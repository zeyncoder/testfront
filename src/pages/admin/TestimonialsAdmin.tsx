import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axiosInstance';

interface Testimonial {
    id: number;
    header: string;
    description: string;
    imageUrl?: string;
    logoUrl?: string;
}

const TestimonialsAdmin = () => {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([
        {
            id: 1,
            header: "General Manager, City Hotel",
            description: "A complete operational upgrade for our hotel. Since switching to this system, our front desk and housekeeping teams work in perfect sync. Daily operations are faster, clearer, and far more reliable.",
            imageUrl: "",
            logoUrl: ""
        }
    ]);

    const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
    const [newHeader, setNewHeader] = useState('');
    const [newDescription, setNewDescription] = useState('');
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [selectedLogo, setSelectedLogo] = useState<File | null>(null);

    const openEdit = (t: Testimonial) => {
        setEditingTestimonial({ ...t });
        setNewHeader(t.header);
        setNewDescription(t.description);
        setSelectedImage(null);
        setSelectedLogo(null);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedImage(e.target.files[0]);
            toast.success(`Şəkil seçildi: ${e.target.files[0].name}`);
        }
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedLogo(e.target.files[0]);
            toast.success(`Logo seçildi: ${e.target.files[0].name}`);
        }
    };

    const uploadImage = async (type: 'image' | 'logo') => {
        const file = type === 'image' ? selectedImage : selectedLogo;
        if (!file || !editingTestimonial) {
            toast.error('Əvvəlcə fayl seçin!');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        try {
            const endpoint = type === 'image'
                ? `/admin/testimonials/${editingTestimonial.id}/image`
                : `/admin/testimonials/${editingTestimonial.id}/logo`;

            await api.post(endpoint, formData);   // axiosInstance avtomatik multipart header əlavə edir

            toast.success(`${type === 'image' ? 'Şəkil' : 'Logo'} uğurla yükləndi!`);

            // Lokal preview
            const previewUrl = URL.createObjectURL(file);
            setTestimonials(prev => prev.map(t =>
                t.id === editingTestimonial.id
                    ? type === 'image'
                        ? { ...t, imageUrl: previewUrl }
                        : { ...t, logoUrl: previewUrl }
                    : t
            ));

            setSelectedImage(null);
            setSelectedLogo(null);

        } catch (error) {
            console.error('Upload error:', error);
            toast.error('Yükləmə alınmadı. Backend endpoint-i yoxlayın.');
        }
    };

    const saveTestimonial = () => {
        if (!editingTestimonial) return;

        if (editingTestimonial.id === 0) {
            const newTestimonial: Testimonial = {
                id: Date.now(),
                header: newHeader,
                description: newDescription,
                imageUrl: "",
                logoUrl: ""
            };
            setTestimonials([...testimonials, newTestimonial]);
        } else {
            setTestimonials(testimonials.map(t =>
                t.id === editingTestimonial.id
                    ? { ...t, header: newHeader, description: newDescription }
                    : t
            ));
        }

        toast.success('Rəy yadda saxlanıldı');
        setEditingTestimonial(null);
        setNewHeader('');
        setNewDescription('');
    };

    const deleteTestimonial = (id: number) => {
        setTestimonials(testimonials.filter(t => t.id !== id));
        toast.success('Rəy silindi');
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Testimonials</h1>
                    <p className="text-gray-600 mt-1">Müştəri rəylərini və şəkilləri idarə edin</p>
                </div>
                <button
                    onClick={() => setEditingTestimonial({ id: 0, header: '', description: '', imageUrl: '', logoUrl: '' })}
                    className="px-6 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700"
                >
                    Yeni Client Əlavə Et
                </button>
            </div>

            <div className="space-y-6">
                {testimonials.map((t) => (
                    <div key={t.id} className="bg-white rounded-3xl shadow p-8 border border-gray-100">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <p className="font-semibold text-lg">{t.header}</p>
                                <p className="text-gray-600 mt-3 line-clamp-3">{t.description}</p>
                            </div>
                            <div className="flex gap-3">
                                <button onClick={() => openEdit(t)} className="text-blue-600 hover:text-blue-700">Edit</button>
                                <button onClick={() => deleteTestimonial(t.id)} className="text-red-600 hover:text-red-700">Sil</button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="border border-dashed border-gray-300 rounded-2xl p-6 text-center">
                                <p className="text-sm font-medium text-gray-500 mb-3">Image</p>
                                {t.imageUrl ? (
                                    <img src={t.imageUrl} alt="client" className="h-28 mx-auto rounded-lg object-cover" />
                                ) : (
                                    <div className="h-28 flex items-center justify-center text-gray-400 text-sm">Şəkil yoxdur</div>
                                )}
                            </div>

                            <div className="border border-dashed border-gray-300 rounded-2xl p-6 text-center">
                                <p className="text-sm font-medium text-gray-500 mb-3">Logo</p>
                                {t.logoUrl ? (
                                    <img src={t.logoUrl} alt="logo" className="h-28 mx-auto rounded-lg object-cover" />
                                ) : (
                                    <div className="h-28 flex items-center justify-center text-gray-400 text-sm">Logo yoxdur</div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {editingTestimonial && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-lg">
                        <h2 className="text-2xl font-semibold mb-6">
                            {editingTestimonial.id === 0 ? 'Yeni Client Əlavə Et' : 'Client Redaktəsi'}
                        </h2>

                        <input
                            type="text"
                            value={newHeader}
                            onChange={(e) => setNewHeader(e.target.value)}
                            placeholder="Header"
                            className="w-full border border-gray-300 rounded-2xl px-4 py-3 mb-4"
                        />

                        <textarea
                            value={newDescription}
                            onChange={(e) => setNewDescription(e.target.value)}
                            placeholder="Description"
                            className="w-full h-32 border border-gray-300 rounded-2xl px-4 py-3 mb-6"
                        />

                        {/* Image Upload */}
                        <div className="mb-6">
                            <p className="font-medium mb-2">Şəkil yüklə</p>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            {selectedImage && <p className="text-green-600 text-sm mt-2">Seçildi: {selectedImage.name}</p>}
                            <button
                                onClick={() => uploadImage('image')}
                                disabled={!selectedImage}
                                className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-2xl disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                Şəkli Yüklə
                            </button>
                        </div>

                        {/* Logo Upload */}
                        <div className="mb-6">
                            <p className="font-medium mb-2">Logo yüklə</p>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleLogoChange}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />
                            {selectedLogo && <p className="text-green-600 text-sm mt-2">Seçildi: {selectedLogo.name}</p>}
                            <button
                                onClick={() => uploadImage('logo')}
                                disabled={!selectedLogo}
                                className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-2xl disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                Logonu Yüklə
                            </button>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <button
                                onClick={saveTestimonial}
                                className="flex-1 bg-blue-600 text-white py-3.5 rounded-2xl font-medium hover:bg-blue-700"
                            >
                                Yadda Saxla
                            </button>
                            <button
                                onClick={() => setEditingTestimonial(null)}
                                className="flex-1 bg-gray-200 py-3.5 rounded-2xl font-medium hover:bg-gray-300"
                            >
                                Ləğv et
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TestimonialsAdmin;