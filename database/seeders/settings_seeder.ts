import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Setting from '#models/setting'

export default class extends BaseSeeder {
    async run() {
        console.log('--- SEEDING SETTINGS (FIX MAPS & SOCIALS) ---')

        const settings = [
            { key: 'site_title', value: 'SMK Al Munawwarah' },
            { key: 'email', value: 'smkalmunawwarahclp@gmail.com' },
            { key: 'phone', value: '(0282) 5263015' },
            { key: 'address', value: 'Jl. Kutilang No. 1 Slarang, Kesugihan, Kab. Cilacap, Jawa Tengah' },
            { key: 'social_facebook', value: 'https://facebook.com/smkalmunawwarahcilacap' },
            { key: 'social_instagram', value: 'https://instagram.com/smkalmunawwarah' },
            { key: 'social_twitter', value: 'https://twitter.com/smkalmunawwarah' },
            { key: 'social_youtube', value: 'https://youtube.com/@smkalmunawwarah' },
            { key: 'map_embed', value: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3954.897365287652!2d109.0831683!3d-7.6698667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e656d0bd030060d%3A0xe4758d6978430b8!2sSMK%20Al%20Munawwarah!5e0!3m2!1sen!2sid!4v1709600000000!5m2!1sen!2sid' },

            // Homepage Customization
            { key: 'hero_title', value: 'Mewujudkan Generasi Unggul & Berakhlak Mulia' },
            { key: 'hero_description', value: 'SMK Al Munawwarah Cilacap mempersiapkan siswa dengan kompetensi keahlian Teknik, Otomotif, dan Akuntansi serta pembinaan karakter Islami yang kuat.' },
            { key: 'hero_image', value: '/assets/images/hero-bg.jpg' }, // Placeholder, user can upload real one

            // Admin Theme
            { key: 'theme_color', value: '#16a34a' }, // green-600
        ]

        for (const s of settings) {
            await Setting.updateOrCreate(
                { key: s.key },
                { value: s.value, type: 'text' }
            )
        }

        console.log('Settings seeded.')
    }
}
