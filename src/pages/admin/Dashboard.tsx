import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../../components/ui/dialog';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    const files = Array.from(e.target.files);
    const formDataUpload = new FormData();
    files.forEach(file => formDataUpload.append('media', file));

    setIsUploading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/upload', formDataUpload, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      
      const newUrls = res.data.urls.join(', ');
      setFormData(prev => ({
        ...prev,
        images: prev.images ? `${prev.images}, ${newUrls}` : newUrls
      }));
    } catch (error) {
      console.error('Upload failed', error);
      setErrorMessage('Failed to upload files');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    stock: '',
    images: '' // comma separated for now
  });

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const [prodRes, ordRes] = await Promise.all([
        axios.get('/api/products'),
        axios.get('/api/orders', { headers })
      ]);
      setProducts(prodRes.data);
      setOrders(ordRes.data);
    } catch (error) {
      console.error('Failed to fetch admin data', error);
    }
  };

  const handleOpenModal = (product: any = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price.toString(),
        description: product.description,
        category: product.category,
        stock: product.stock.toString(),
        images: product.images.join(', ')
      });
    } else {
      setEditingProduct(null);
      setFormData({ name: '', price: '', description: '', category: '', stock: '', images: '' });
    }
    setIsModalOpen(true);
  };

  const handleSaveProduct = async () => {
    if (!formData.name || !formData.price || !formData.category || !formData.description) {
      setErrorMessage('Please fill in all required fields (Name, Price, Category, Description)');
      return;
    }

    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };
    
    const payload = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      images: formData.images ? formData.images.split(',').map(s => s.trim()).filter(Boolean) : []
    };

    try {
      if (editingProduct) {
        await axios.put(`/api/products/${editingProduct._id}`, payload, { headers });
      } else {
        await axios.post('/api/products', payload, { headers });
      }
      setIsModalOpen(false);
      fetchData(); // Refresh list
    } catch (error: any) {
      console.error('Failed to save product', error);
      setErrorMessage(error.response?.data?.message || 'Failed to save product');
    }
  };

  const confirmDelete = (id: string) => {
    setDeleteConfirmId(id);
  };

  const executeDelete = async () => {
    if (!deleteConfirmId) return;
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`/api/products/${deleteConfirmId}`, { headers: { Authorization: `Bearer ${token}` } });
      setDeleteConfirmId(null);
      fetchData();
    } catch (error: any) {
      console.error('Failed to delete product', error);
      setErrorMessage(error.response?.data?.message || 'Failed to delete product');
      setDeleteConfirmId(null);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="flex gap-4 mb-8 border-b pb-4">
        <Button 
          variant={activeTab === 'products' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('products')}
        >
          Products
        </Button>
        <Button 
          variant={activeTab === 'orders' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('orders')}
        >
          Orders
        </Button>
      </div>

      {activeTab === 'products' && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Manage Products</h2>
            <Button onClick={() => handleOpenModal()}>Add New Product</Button>
          </div>
          <div className="bg-card border rounded-lg overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Category</th>
                  <th className="px-6 py-3">Price</th>
                  <th className="px-6 py-3">Stock</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p: any) => (
                  <tr key={p._id} className="border-b last:border-0">
                    <td className="px-6 py-4 font-medium">{p.name}</td>
                    <td className="px-6 py-4">{p.category}</td>
                    <td className="px-6 py-4">${p.price}</td>
                    <td className="px-6 py-4">{p.stock}</td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button onClick={() => handleOpenModal(p)} className="text-primary hover:underline">Edit</button>
                      <button onClick={() => confirmDelete(p._id)} className="text-destructive hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div>
          <h2 className="text-xl font-semibold mb-6">Manage Orders</h2>
          <div className="bg-card border rounded-lg overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="px-6 py-3">Order ID</th>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-6 py-3">Total</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o: any) => (
                  <tr key={o._id} className="border-b last:border-0">
                    <td className="px-6 py-4 font-mono text-xs">{o._id}</td>
                    <td className="px-6 py-4">{o.userId?.name || 'Guest'}</td>
                    <td className="px-6 py-4">${o.total.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        o.status === 'completed' ? 'bg-green-100 text-green-800' :
                        o.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">{new Date(o.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Product Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Name</label>
              <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <label className="text-sm font-medium">Price ($)</label>
                <Input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-medium">Stock</label>
                <Input type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
              </div>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Category</label>
              <select 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.category} 
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                <option value="">Select a category</option>
                <option value="Lace Frontal - Closure - Wig">Lace Frontal - Closure - Wig</option>
                <option value="Keratin Hair">Keratin Hair</option>
                <option value="Tape Hair">Tape Hair</option>
                <option value="Bulk Hair Bundles">Bulk Hair Bundles</option>
                <option value="Virgin Hair Unprocessed">Virgin Hair Unprocessed</option>
                <option value="Raw Hair">Raw Hair</option>
                <option value="Ungrouped">Ungrouped</option>
              </select>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Image/Video URLs (comma separated)</label>
              <div className="flex gap-2 items-start">
                <Textarea className="flex-1" placeholder="https://image1.jpg, https://video1.mp4" value={formData.images} onChange={e => setFormData({...formData, images: e.target.value})} />
                <div className="flex flex-col gap-2 w-32 shrink-0">
                  <label className="cursor-pointer bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-4 py-2 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors">
                    {isUploading ? 'Uploading...' : 'Upload Files'}
                    <input type="file" multiple accept="image/*,video/*" className="hidden" onChange={handleFileUpload} disabled={isUploading} />
                  </label>
                </div>
              </div>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveProduct}>Save Product</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={!!deleteConfirmId} onOpenChange={(open) => !open && setDeleteConfirmId(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p>Are you sure you want to delete this product? This action cannot be undone.</p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>Cancel</Button>
            <Button variant="destructive" onClick={executeDelete}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Error Message Modal */}
      <Dialog open={!!errorMessage} onOpenChange={(open) => !open && setErrorMessage(null)}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Error</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-destructive">{errorMessage}</p>
          </div>
          <DialogFooter>
            <Button onClick={() => setErrorMessage(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
