
import { Head, router } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface Attendance {
    id: number;
    employee: {
        name: string;
        qr_token: string;
    };
    check_in: string;
    check_out: string | null;
    status: string;
}

interface Props {
    attendances: Attendance[];
}

export default function Index({ attendances }: Props) {
    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <Head title="Riwayat Absen" />
            
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <button onClick={() => router.visit('/dashboard')} className="p-2 hover:bg-gray-200 rounded">
                            <ArrowLeft size={20} />
                        </button>
                        <h1 className="text-xl font-bold">Riwayat Absensi</h1>
                    </div>
                    
                    <button 
                        onClick={() => {
                            if (confirm('Apakah Anda yakin ingin menghapus semua absensi hari ini?')) {
                                router.delete('/attendance/reset');
                            }
                        }}
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
                    >
                        Reset Absensi Hari Ini
                    </button>
                </div>

                <div className="bg-white rounded shadow-sm overflow-hidden border border-gray-200">
                    <div className="p-4 border-b bg-gray-50">
                        <p className="text-sm font-medium text-gray-600">Daftar kehadiran karyawan (Terbaru di atas)</p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-100 border-b">
                                <tr>
                                    <th className="p-4 font-semibold text-gray-700">Nama Karyawan</th>
                                    <th className="p-4 font-semibold text-gray-700 text-center">Masuk</th>
                                    <th className="p-4 font-semibold text-gray-700 text-center">Pulang</th>
                                    <th className="p-4 font-semibold text-gray-700 text-center">Tanggal</th>
                                    <th className="p-4 font-semibold text-gray-700 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {attendances.map((att) => (
                                    <tr key={att.id} className="hover:bg-gray-50">
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900">{att.employee.name}</div>
                                            <div className="text-xs text-gray-500 font-mono">{att.employee.qr_token}</div>
                                        </td>
                                        <td className="p-4 text-center font-mono text-blue-600 font-semibold">
                                            {format(new Date(att.check_in), 'HH:mm:ss')}
                                        </td>
                                        <td className="p-4 text-center font-mono text-orange-600 font-semibold">
                                            {att.check_out ? format(new Date(att.check_out), 'HH:mm:ss') : '--:--:--'}
                                        </td>
                                        <td className="p-4 text-center text-gray-600">
                                            {format(new Date(att.check_in), 'dd MMM yyyy', { locale: id })}
                                        </td>
                                        <td className="p-4 text-center">
                                            {att.status === 'late' ? (
                                                <span className="px-2 py-1 rounded text-xs font-bold bg-red-100 text-red-700">Terlambat</span>
                                            ) : (
                                                <span className="px-2 py-1 rounded text-xs font-bold bg-green-100 text-green-700">Hadir</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {attendances.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-10 text-center text-gray-400">Belum ada data absensi hari ini.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
