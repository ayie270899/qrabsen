import { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import { UserPlus, Trash2, Edit2, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface Employee {
    id: number;
    name: string;
    age: number;
    work_duration: string;
    qr_token: string;
}

interface Props {
    employees: Employee[];
}

export default function Index({ employees }: Props) {
    const [search, setSearch] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

    const filteredEmployees = employees.filter(emp => 
        emp.name.toLowerCase().includes(search.toLowerCase()) || 
        emp.qr_token.toLowerCase().includes(search.toLowerCase())
    );

    const { data, setData, post, put, processing, reset, errors } = useForm({
        name: '',
        age: '' as any,
        work_duration: '',
        qr_token: '',
    });

    const submitAdd = (e: React.FormEvent) => {
        e.preventDefault();
        post('/employees', { onSuccess: () => { setIsAddModalOpen(false); reset(); } });
    };

    const submitEdit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingEmployee) return;
        put(`/employees/${editingEmployee.id}`, { onSuccess: () => { setIsEditModalOpen(false); reset(); } });
    };

    const openEdit = (emp: Employee) => {
        setEditingEmployee(emp);
        setData({ name: emp.name, age: emp.age as any, work_duration: emp.work_duration, qr_token: emp.qr_token });
        setIsEditModalOpen(true);
    };

    const handleDelete = (id: number) => {
        if (confirm('Hapus karyawan ini?')) router.delete(`/employees/${id}`);
    };

    const generateToken = () => {
        const randomToken = 'EMP' + Math.floor(1000 + Math.random() * 9000);
        setData('qr_token', randomToken);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <Head title="Data Karyawan" />
            <div className="max-w-6xl mx-auto bg-white rounded shadow-sm overflow-hidden">
                <div className="p-4 border-b flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-xl font-bold">Data Karyawan</h1>
                    <div className="flex gap-2">
                        <input 
                            type="text" placeholder="Cari..." 
                            className="border px-3 py-1 rounded text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            value={search} onChange={e => setSearch(e.target.value)}
                        />
                        <button 
                            onClick={() => setIsAddModalOpen(true)}
                            className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-bold flex items-center gap-1 hover:bg-blue-700"
                        >
                            <UserPlus size={16} /> Tambah
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 border-b">
                            <tr>
                                <th className="p-3">Nama</th>
                                <th className="p-3">Usia</th>
                                <th className="p-3">Lama Kerja</th>
                                <th className="p-3">ID / Token</th>
                                <th className="p-3 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {filteredEmployees.map(emp => (
                                <tr key={emp.id} className="hover:bg-gray-50">
                                    <td className="p-3 font-medium">{emp.name}</td>
                                    <td className="p-3">{emp.age} Thn</td>
                                    <td className="p-3">{emp.work_duration}</td>
                                    <td className="p-3 text-gray-500">{emp.qr_token}</td>
                                    <td className="p-3">
                                        <div className="flex justify-center gap-3">
                                            <button onClick={() => setSelectedEmployee(emp)} className="text-green-600 hover:opacity-75"><QrCode size={18} /></button>
                                            <button onClick={() => openEdit(emp)} className="text-blue-600 hover:opacity-75"><Edit2 size={18} /></button>
                                            <button onClick={() => handleDelete(emp.id)} className="text-red-600 hover:opacity-75"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Tambah */}
            {isAddModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
                        <h2 className="text-lg font-bold mb-4">Tambah Karyawan</h2>
                        <form onSubmit={submitAdd} className="space-y-3">
                            <div>
                                <input className="w-full border p-2 rounded" placeholder="Nama" value={data.name} onChange={e => setData('name', e.target.value)} required />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <input className="border p-2 rounded w-full" type="number" placeholder="Usia" value={data.age} onChange={e => setData('age', e.target.value)} required />
                                    {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
                                </div>
                                <div>
                                    <input className="border p-2 rounded w-full" placeholder="Lama Kerja" value={data.work_duration} onChange={e => setData('work_duration', e.target.value)} required />
                                    {errors.work_duration && <p className="text-red-500 text-xs mt-1">{errors.work_duration}</p>}
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <div className="flex-1">
                                    <input className="w-full border p-2 rounded" placeholder="Token QR (ID)" value={data.qr_token} onChange={e => setData('qr_token', e.target.value)} required />
                                    {errors.qr_token && <p className="text-red-500 text-xs mt-1">{errors.qr_token}</p>}
                                </div>
                                <button type="button" onClick={generateToken} className="bg-gray-100 border px-3 rounded text-xs font-bold hover:bg-gray-200">Acak</button>
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-gray-500">Batal</button>
                                <button className="bg-blue-600 text-white px-4 py-2 rounded font-bold" disabled={processing}>Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Edit */}
            {isEditModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
                        <h2 className="text-lg font-bold mb-4">Edit Karyawan</h2>
                        <form onSubmit={submitEdit} className="space-y-3">
                            <div>
                                <input className="w-full border p-2 rounded" placeholder="Nama" value={data.name} onChange={e => setData('name', e.target.value)} required />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <input className="border p-2 rounded w-full" type="number" placeholder="Usia" value={data.age} onChange={e => setData('age', e.target.value)} required />
                                    {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
                                </div>
                                <div>
                                    <input className="border p-2 rounded w-full" placeholder="Lama Kerja" value={data.work_duration} onChange={e => setData('work_duration', e.target.value)} required />
                                    {errors.work_duration && <p className="text-red-500 text-xs mt-1">{errors.work_duration}</p>}
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 text-gray-500">Batal</button>
                                <button className="bg-blue-600 text-white px-4 py-2 rounded font-bold" disabled={processing}>Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal QR Code */}
            {selectedEmployee && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-6 rounded shadow-lg text-center">
                        <h3 className="font-bold mb-4">QR Code: {selectedEmployee.name}</h3>
                        <div className="flex justify-center mb-4">
                            <QRCodeSVG value={selectedEmployee.qr_token} size={200} />
                        </div>
                        <button onClick={() => setSelectedEmployee(null)} className="bg-gray-200 px-4 py-2 rounded font-bold">Tutup</button>
                    </div>
                </div>
            )}
        </div>
    );
}
