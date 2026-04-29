import { Head, Link } from '@inertiajs/react';
import { Users, QrCode, ClipboardList } from 'lucide-react';

interface Props {
    totalEmployees: number;
    presentToday: number;
}

export default function Dashboard({ totalEmployees, presentToday }: Props) {
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <Head title="Dashboard" />

            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Dashboard Absensi</h1>
                    <p className="text-gray-600">Selamat datang di sistem absensi karyawan.</p>
                </header>

                {/* Ringkasan Statistik */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <div className="bg-white p-4 rounded shadow border-l-4 border-blue-500">
                        <p className="text-sm text-gray-500 font-medium">Total Karyawan</p>
                        <p className="text-2xl font-bold">{totalEmployees}</p>
                    </div>
                    <div className="bg-white p-4 rounded shadow border-l-4 border-green-500">
                        <p className="text-sm text-gray-500 font-medium">Hadir Hari Ini</p>
                        <p className="text-2xl font-bold">{presentToday}</p>
                    </div>
                </div>

                {/* Menu Navigasi */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link 
                        href="/scan"
                        className="bg-white p-6 rounded shadow hover:bg-gray-50 flex flex-col items-center text-center transition"
                    >
                        <QrCode className="w-10 h-10 text-blue-600 mb-3" />
                        <span className="font-bold">Scan QR</span>
                    </Link>

                    <Link 
                        href="/employees"
                        className="bg-white p-6 rounded shadow hover:bg-gray-50 flex flex-col items-center text-center transition"
                    >
                        <Users className="w-10 h-10 text-green-600 mb-3" />
                        <span className="font-bold">Data Karyawan</span>
                    </Link>

                    <Link 
                        href="/attendance"
                        className="bg-white p-6 rounded shadow hover:bg-gray-50 flex flex-col items-center text-center transition"
                    >
                        <ClipboardList className="w-10 h-10 text-orange-600 mb-3" />
                        <span className="font-bold">Riwayat Absen</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
