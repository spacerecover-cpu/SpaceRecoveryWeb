import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useLanguage } from '../components/common/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger
} from '@/components/ui/dialog';
import { Star, Plus, Pencil, Trash2, Loader2, StarOff } from 'lucide-react';

const emptyForm = {
  customer_name: '',
  rating: 5,
  review_text: '',
  review_date: '',
  source: 'Google',
  is_featured: false
};

export default function ReviewsAdmin() {
  const { isRTL } = useLanguage();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    base44.auth
      .me()
      .then((u) => setUser(u))
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  const loadReviews = async () => {
    setLoadingList(true);
    try {
      const items = await base44.entities.Review.list('-created_date', 200);
      setReviews(items || []);
    } catch (e) {
      setReviews([]);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') loadReviews();
  }, [user]);

  if (checking) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign in required</h1>
        <p className="text-gray-500 mb-4">You're not signed in to the app. Sign in with an admin account to manage reviews.</p>
        <Button onClick={() => base44.auth.redirectToLogin(window.location.href)} className="bg-blue-600 hover:bg-blue-700">
          Sign in
        </Button>
      </div>
    );
  }

  if (user.role !== 'admin') {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Admins only</h1>
        <p className="text-gray-500">
          You must be signed in as an admin to manage reviews.
        </p>
        <div className="mt-4 inline-block bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700">
          Signed in as: <strong>{user.email}</strong> · role: <code className="bg-gray-200 px-1 rounded">{String(user.role)}</code>
          <div className="mt-2 text-xs text-gray-500">Set this account's role to <strong>Admin</strong> in Dashboard → Users.</div>
        </div>
      </div>
    );
  }

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (review) => {
    setEditingId(review.id);
    setForm({
      customer_name: review.customer_name || '',
      rating: review.rating || 5,
      review_text: review.review_text || '',
      review_date: review.review_date ? review.review_date.slice(0, 10) : '',
      source: review.source || 'Google',
      is_featured: !!review.is_featured
    });
    setDialogOpen(true);
  };

  const submitReview = async (keepOpen) => {
    if (!form.customer_name || !form.review_text) return;
    setSaving(true);
    try {
      const payload = {
        customer_name: form.customer_name.trim(),
        rating: Number(form.rating),
        review_text: form.review_text.trim(),
        review_date: form.review_date || null,
        source: form.source || 'Google',
        is_featured: !!form.is_featured
      };
      if (editingId) {
        await base44.entities.Review.update(editingId, payload);
        setDialogOpen(false);
      } else {
        await base44.entities.Review.create(payload);
        if (keepOpen) {
          setForm(emptyForm);
        } else {
          setDialogOpen(false);
        }
      }
      await loadReviews();
    } catch (err) {
      alert('Error saving review: ' + (err?.message || err));
    } finally {
      setSaving(false);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    submitReview(false);
  };

  const handleSaveAndAdd = (e) => {
    e.preventDefault();
    submitReview(true);
  };

  const handleDelete = async (review) => {
    if (!confirm(`Delete review from ${review.customer_name}?`)) return;
    try {
      await base44.entities.Review.delete(review.id);
      await loadReviews();
    } catch (err) {
      alert('Error deleting: ' + (err?.message || err));
    }
  };

  const toggleFeatured = async (review) => {
    try {
      await base44.entities.Review.update(review.id, {
        is_featured: !review.is_featured
      });
      await loadReviews();
    } catch (err) {
      alert('Error updating: ' + (err?.message || err));
    }
  };

  const featuredCount = reviews.filter((r) => r.is_featured).length;

  return (
    <div className="container mx-auto px-4 py-10" dir={isRTL ? 'rtl' : 'ltr'}>
      <button
        onClick={openAdd}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg flex items-center justify-center"
        title="Add Review"
      >
        <Plus className="w-7 h-7" />
      </button>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reviews Manager</h1>
          <p className="text-gray-500 mt-1">
            {reviews.length} total · <span className="text-blue-600 font-medium">{featuredCount}</span> featured on homepage
          </p>
        </div>
        <Button onClick={openAdd} className="bg-blue-600 hover:bg-blue-700 self-start">
          <Plus className="w-4 h-4" /> Add Review
        </Button>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editingId ? 'Edit Review' : 'Add New Review'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="customer_name">Customer Name</Label>
                <Input
                  id="customer_name"
                  value={form.customer_name}
                  onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                  placeholder="e.g. Khalid Al-Muqbali"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Star Rating</Label>
                  <Select
                    value={String(form.rating)}
                    onValueChange={(v) => setForm({ ...form, rating: Number(v) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 4, 3, 2, 1].map((n) => (
                        <SelectItem key={n} value={String(n)}>
                          {n} star{n > 1 ? 's' : ''}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="review_date">Review Date</Label>
                  <Input
                    id="review_date"
                    type="date"
                    value={form.review_date}
                    onChange={(e) => setForm({ ...form, review_date: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="source">Source</Label>
                <Input
                  id="source"
                  value={form.source}
                  onChange={(e) => setForm({ ...form, source: e.target.value })}
                  placeholder="Google, Facebook, etc."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="review_text">Review Text</Label>
                <Textarea
                  id="review_text"
                  value={form.review_text}
                  onChange={(e) => setForm({ ...form, review_text: e.target.value })}
                  rows={5}
                  placeholder="The actual review content..."
                  required
                />
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="is_featured"
                  checked={form.is_featured}
                  onCheckedChange={(v) => setForm({ ...form, is_featured: !!v })}
                />
                <Label htmlFor="is_featured" className="cursor-pointer">
                  Show as featured on homepage carousel
                </Label>
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                {!editingId && (
                  <Button type="button" disabled={saving} variant="secondary" onClick={handleSaveAndAdd}>
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save & Add Another'}
                  </Button>
                )}
                <Button type="submit" disabled={saving} className="bg-blue-600 hover:bg-blue-700">
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : editingId ? 'Save Changes' : 'Add Review'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* List */}
      {loadingList ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-gray-500 mb-4">No reviews yet. Create your first one below.</p>
          <Button onClick={openAdd} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4" /> Add Review
          </Button>
        </div>
      ) : (
        <div className="grid gap-4">
          <button
            onClick={openAdd}
            className="bg-blue-50 hover:bg-blue-100 border-2 border-dashed border-blue-300 rounded-xl p-5 text-left flex items-center gap-3 text-blue-700 transition-colors"
          >
            <span className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
              <Plus className="w-5 h-5" />
            </span>
            <span>
              <span className="block font-semibold">Add New Review</span>
              <span className="block text-sm text-blue-500">Click here to create a new customer review</span>
            </span>
          </button>
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row sm:items-start gap-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-semibold text-gray-900">{review.customer_name}</span>
                  {review.is_featured && (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      Featured
                    </span>
                  )}
                  {review.source && (
                    <span className="text-xs text-gray-400">· {review.source}</span>
                  )}
                </div>
                <div className="flex gap-0.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < (review.rating || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm line-clamp-3">"{review.review_text}"</p>
                {review.review_date && (
                  <p className="text-xs text-gray-400 mt-2">
                    {review.review_date.slice(0, 10)}
                  </p>
                )}
              </div>

              <div className="flex sm:flex-col gap-2 shrink-0">
                <Button
                  size="sm"
                  variant={review.is_featured ? 'default' : 'outline'}
                  onClick={() => toggleFeatured(review)}
                  className={review.is_featured ? 'bg-blue-600 hover:bg-blue-700' : ''}
                >
                  {review.is_featured ? <Star className="w-4 h-4" /> : <StarOff className="w-4 h-4" />}
                  <span className="hidden sm:inline">{review.is_featured ? 'Featured' : 'Feature'}</span>
                </Button>
                <Button size="sm" variant="outline" onClick={() => openEdit(review)}>
                  <Pencil className="w-4 h-4" />
                  <span className="hidden sm:inline">Edit</span>
                </Button>
                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" onClick={() => handleDelete(review)}>
                  <Trash2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Delete</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}