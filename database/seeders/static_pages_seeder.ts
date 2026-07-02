import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Post from '#models/post'
import User from '#models/user'

export default class extends BaseSeeder {
    async run() {
        console.log('--- STARTING STATIC PAGES SEEDER ---')

        // Ensure we have at least one user to be the author
        let author = await User.first()
        if (!author) {
            console.log('No users found. Creating default admin user...')
            try {
                author = await User.create({
                    fullName: 'Admin',
                    email: 'admin@example.com',
                    password: 'password',
                })
                console.log('Default admin user created.')
            } catch (e) {
                console.error('Failed to create user:', e)
            }
        }

        if (!author) {
            console.error('CRITICAL: Cannot proceed without an author.')
            return
        }

        console.log(`Using author ID: ${author.id}`)

        const pages = [
            {
                title: 'Tentang Kami',
                slug: 'tentang-kami',
                content: `
                    <p>SMK Al Munawwarah Cilacap adalah lembaga pendidikan kejuruan swasta yang berlokasi di Kesugihan, Cilacap. Sekolah ini berkomitmen untuk mencetak lulusan yang tidak hanya kompeten di bidang teknis, tetapi juga memiliki karakter islami yang kuat.</p>
                    
                    <h3>Visi</h3>
                    <p>Mewujudkan sumber daya manusia yang berakhlak mulia, mandiri, produktif, kompeten, dan kreatif.</p>

                    <h3>Misi</h3>
                    <ul>
                        <li>Menyelenggarakan pendidikan yang mengintegrasikan nilai-nilai keislaman dengan ilmu pengetahuan dan teknologi.</li>
                        <li>Melaksanakan pembelajaran berbasis kompetensi (Competency Based Training) dan produksi (Production Based Training).</li>
                        <li>Meningkatkan kerjasama dengan Dunia Usaha dan Dunia Industri (DU/DI).</li>
                        <li>Membekali peserta didik dengan keterampilan wirausaha.</li>
                    </ul>

                    <h3>Fasilitas</h3>
                    <p>Untuk menunjang kegiatan pembelajaran teori dan praktik, SMK Al Munawwarah menyediakan:</p>
                    <ul>
                        <li>Gedung Sekolah Representatif</li>
                        <li>Laboratorium Komputer (TKJ)</li>
                        <li>Bengkel Otomotif (TKR)</li>
                        <li>Workshop Ketenagalistrikan (TPTL)</li>
                        <li>Laboratorium Akuntansi</li>
                        <li>Masjid & Sarana Ibadah</li>
                        <li>Perpustakaan</li>
                        <li>Area Parkir Luas</li>
                    </ul>
                `,
            },
            {
                title: 'PPDB 2024/2025',
                slug: 'ppdb',
                content: `
                    <p>Penerimaan Peserta Didik Baru (PPDB) SMK Al Munawwarah Cilacap Tahun Pelajaran 2024/2025 telah dibuka! Mari bergabung bersama kami untuk masa depan yang gemilang.</p>

                    <h3>Kompetensi Keahlian</h3>
                    <ul>
                        <li>Teknik Komputer & Jaringan (TKJ)</li>
                        <li>Teknik Kendaraan Ringan Otomotif (TKRO)</li>
                        <li>Teknik Pembangkit Tenaga Listrik (TPTL)</li>
                        <li>Akuntansi & Keuangan Lembaga (AKL)</li>
                    </ul>

                    <h3>Waktu Pendaftaran</h3>
                    <ul>
                        <li><strong>Gelombang 1:</strong> Januari - Maret 2024</li>
                        <li><strong>Gelombang 2:</strong> April - Juni 2024</li>
                        <li><strong>Pelayanan:</strong> Senin s.d Sabtu, Pukul 08.00 - 14.00 WIB</li>
                    </ul>

                    <h3>Syarat Pendaftaran</h3>
                    <ol>
                        <li>Mengisi Formulir Pendaftaran.</li>
                        <li>Fotokopi Ijazah/Surat Keterangan Lulus (2 lembar).</li>
                        <li>Fotokopi Kartu Keluarga & Akta Kelahiran (2 lembar).</li>
                        <li>Pas Foto berwarna 3x4 (4 lembar).</li>
                        <li>Fotokopi KIP/KPS/PKH (jika ada).</li>
                    </ol>

                    <h3>Tempat Pendaftaran</h3>
                    <p><strong>Kampus SMK Al Munawwarah</strong><br>
                    Jl. Kutilang No. 1 Slarang, Kec. Kesugihan, Kab. Cilacap, Jawa Tengah.</p>

                    <p><em>Contact Person: (0282) 5263015</em></p>
                `,
            }
        ]

        for (const page of pages) {
            console.log(`Seeding page: ${page.slug}`)
            try {
                await Post.updateOrCreate(
                    { slug: page.slug },
                    {
                        ...page,
                        type: 'page',
                        isPublished: true,
                        authorId: author.id
                    }
                )
            } catch (err) {
                console.error(`Failed to seed ${page.slug}:`, err)
            }
        }

        console.log('Static pages seeded successfully.')
    }
}
