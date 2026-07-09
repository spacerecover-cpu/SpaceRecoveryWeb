// Deterministic, rule-based diagnostics — the local replacement for the old
// Base44 `InvokeLLM` calls in the Diagnostic Wizard and Price Estimator.
//
// `diagnose()` returns the same shape the UI already consumes from the LLM:
//   { severity, recommended_action, explanation, dos[], donts[], urgency, relevant_service }
//
// Output is intentionally English to match the previous LLM behaviour. The logic
// lives in one module so all four call sites (DiagnosticWizard, DiagnosticWizardModal,
// Pricing, PriceEstimatorModal) stay consistent.

const PHYSICAL_HINTS = [
  'click', 'clicking', 'buzz', 'beep', 'grind', 'noise', 'not spinning', 'wont spin',
  'not detected', 'not recognized', 'undetected', 'physical', 'dropped', 'drop', 'fell',
  'water', 'liquid', 'wet', 'burn', 'burnt', 'smoke', 'fire', 'power', 'dead', 'no power',
  'damage', 'damaged', 'broken', 'crack', 'short',
];

const SPECIAL_HINTS = [
  'raid', 'server', 'nas', 'encrypted', 'encryption', 'bitlocker', 'ransomware',
  'locked', 'firmware', 'chip-off', 'monolithic', 'forensic',
];

const LOGICAL_HINTS = [
  'deleted', 'delete', 'format', 'formatted', 'corrupt', 'corrupted', 'accidental',
  'lost partition', 'raw', 'cannot open', 'missing files', 'virus',
];

const DEVICE_SERVICE = [
  [/ssd|solid.?state|nvme|m\.?2/i, 'SSD Recovery'],
  [/raid|server/i, 'RAID Recovery'],
  [/nas/i, 'RAID Recovery'],
  [/phone|mobile|android|iphone|ios|tablet/i, 'Mobile Recovery'],
  [/hdd|hard.?disk|hard.?drive|external/i, 'HDD Recovery'],
  [/card|sd|cf|usb|flash|pen.?drive/i, 'Data Recovery'],
];

const has = (haystack, needles) => needles.some((n) => haystack.includes(n));

function classify({ deviceType = '', symptoms = [] }) {
  const blob = [deviceType, ...(Array.isArray(symptoms) ? symptoms : [symptoms])]
    .join(' ')
    .toLowerCase();
  if (has(blob, SPECIAL_HINTS)) return 'special';
  if (has(blob, PHYSICAL_HINTS)) return 'physical';
  if (has(blob, LOGICAL_HINTS)) return 'logical';
  return 'logical';
}

function relevantService(deviceType = '', symptoms = []) {
  const blob = `${deviceType} ${(Array.isArray(symptoms) ? symptoms : [symptoms]).join(' ')}`;
  for (const [re, service] of DEVICE_SERVICE) if (re.test(blob)) return service;
  return 'Data Recovery';
}

// `attempts` may be a boolean-ish flag ('yes'/'no') from the estimator, or a
// descriptive string from the wizard. Treat anything that isn't clearly "no" as
// a prior attempt when it mentions software/DIY.
function attemptedRecovery(attempts) {
  const a = String(attempts || '').toLowerCase();
  if (!a || a === 'no' || a.includes('nothing') || a.includes('not')) return false;
  return a === 'yes' || a.includes('software') || a.includes('tried') || a.includes('diy') || a.includes('attempt');
}

const BASE_DOS = [
  'Power the device off and stop using it to avoid overwriting recoverable data.',
  'Keep the device in a cool, dry, static-free place until it can be evaluated.',
  'Contact a professional lab before trying any further recovery steps.',
];

const BASE_DONTS = [
  'Do not run repeated recovery software on a failing device.',
  'Do not open the drive or device yourself outside a clean-room environment.',
  'Do not repeatedly power-cycle a device that makes unusual noises.',
];

const PHYSICAL_DONTS = [
  'Do not keep powering on a device that clicks, buzzes, or is not detected.',
  'Do not put a water-damaged device in rice or try to dry it with heat.',
  'Do not open the device — physical recovery requires a clean-room lab.',
];

const LOGICAL_DOS = [
  'Stop saving new files to the affected drive immediately.',
  'Do not reformat or run "repair" tools that may write to the disk.',
  'Note down exactly what happened so the lab can target the recovery.',
];

/**
 * @param {{deviceType?: string, symptoms?: string[]|string, dataImportance?: string, attempts?: string}} input
 */
export function diagnose(input = {}) {
  const { deviceType = '', symptoms = [], dataImportance = '', attempts } = input;
  // Callers that already know the failure class (e.g. the price estimators) can
  // pass `type` directly; otherwise infer it from the symptoms/device.
  const type = input.type || classify({ deviceType, symptoms });
  const attempted = attemptedRecovery(attempts);
  const critical = /critical|business|irreplaceable|very|high/i.test(String(dataImportance));

  let severity = type === 'special' ? 'critical' : type === 'physical' ? 'high' : 'medium';
  if (type === 'logical' && critical) severity = 'high';
  if (type === 'physical' && (critical || attempted)) severity = 'critical';

  const urgency = type === 'physical' || type === 'special' ? 'immediate' : attempted ? 'soon' : 'moderate';

  const recommended_action =
    type === 'physical'
      ? 'Stop using the device immediately and bring it in for a professional lab evaluation.'
      : type === 'special'
      ? 'Do not attempt DIY tools — this needs specialist RAID/encryption handling. Contact our lab.'
      : 'Avoid writing new data to the device and request a professional evaluation.';

  const explanation =
    type === 'physical'
      ? 'The symptoms point to a physical or electro-mechanical fault. Continued power-on can cause further, sometimes permanent, damage, so the safest path is a clean-room evaluation.'
      : type === 'special'
      ? 'RAID arrays, encrypted volumes, and ransomware cases are high-complexity recoveries where the wrong step can make data unrecoverable. Specialist handling gives the best outcome.'
      : 'The symptoms suggest a logical issue (deletion, formatting, or corruption). Data is often recoverable if the drive is not written to before recovery begins.';

  const dos = type === 'logical' ? LOGICAL_DOS : BASE_DOS;
  const donts = type === 'physical' ? PHYSICAL_DONTS : BASE_DONTS;

  return {
    severity,
    recommended_action,
    explanation,
    dos,
    donts,
    urgency,
    relevant_service: relevantService(deviceType, symptoms),
  };
}

// Plain-language glossary — replaces the LLM `explainTerm` calls.
const GLOSSARY = {
  'clean room':
    'A clean room is a dust-free, controlled environment where drives can be safely opened. Even a speck of dust can ruin an exposed platter, so physical recovery is done here.',
  'head replacement':
    'The read/write heads are the tiny arms that read data off the spinning platters. When they fail, we transplant matching heads from a donor drive in a clean room to read the data.',
  'firmware':
    'Firmware is the drive’s internal software that tells it how to operate. If it gets corrupted the drive may not be recognised, and it needs specialist tools to repair.',
  pcb:
    'The PCB is the green circuit board on the underside of a drive. If it is burnt or shorted, we repair or swap it to regain access to the data.',
  nand:
    'NAND is the flash memory chip that stores data in SSDs, phones, and memory cards. Recovering from it can require reading the chip directly (chip-off).',
  trim:
    'TRIM is an SSD feature that erases deleted data in the background for speed. It makes SSD recovery harder, which is why acting fast matters.',
  raid:
    'RAID combines several disks into one array for speed or redundancy. When it fails we rebuild the array virtually to extract the data safely.',
  'chip-off':
    'Chip-off recovery means physically removing the memory chip and reading it directly with specialist equipment, used when a device is otherwise dead.',
  monolithic:
    'A monolithic memory card seals the controller and memory into one chip. Recovery requires micro-soldering to tiny internal contacts under a microscope.',
};

export function explainTerm(term = '') {
  const key = String(term).toLowerCase().trim();
  if (GLOSSARY[key]) return GLOSSARY[key];
  const match = Object.keys(GLOSSARY).find((k) => key.includes(k) || k.includes(key));
  if (match) return GLOSSARY[match];
  return `"${term}" is a data-recovery technique our engineers use in the lab. Contact us and we’ll explain how it applies to your specific case.`;
}
