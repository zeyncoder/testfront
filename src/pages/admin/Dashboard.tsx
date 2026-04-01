const Dashboard = () => {
    return (
        <div>
            <div className="mb-10">
                <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2">WebOnly Admin Panelinə xoş gəldiniz</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">ÜMUMİ SORĞULAR</p>
                    <p className="text-5xl font-bold text-gray-900 mt-6">142</p>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">OXUNMAMIŞ SORĞULAR</p>
                    <p className="text-5xl font-bold text-orange-600 mt-6">23</p>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">BU AY</p>
                    <p className="text-5xl font-bold text-green-600 mt-6">48</p>
                </div>
            </div>

            <div className="mt-12 bg-white rounded-3xl p-10 shadow-sm">
                <h3 className="text-xl font-semibold mb-4">Hazırki vəziyyət</h3>
                <p className="text-gray-600 leading-relaxed">
                    Backend ilə əlaqə quruldu. İndi sorğular, demo sorğuları, features, solutions və testimonials idarəetməsini sıra ilə əlavə edəcəyik.
                </p>
            </div>
        </div>
    );
};

export default Dashboard;