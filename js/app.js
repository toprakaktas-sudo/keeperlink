/**
 * Keeperlink - Core Application
 * Modern SPA with AI categorization, groups, and sharing
 */

// ========================================
// Configuration
// ========================================
const CONFIG = {
    storage: {
        links: 'keeperlink_links',
        categories: 'keeperlink_categories',
        groups: 'keeperlink_groups',
        theme: 'keeperlink_theme',
        language: 'keeperlink_language',
        reminders: 'reminder_schedule_v3',
        settings: 'keeperlink_settings'
    },
    defaultLang: 'tr'
};

// ========================================
// Translations
// ========================================
const TRANSLATIONS = {
    tr: {
        nav_home: "Ana Sayfa", nav_groups: "Gruplar", nav_reminders: "Hatırlatıcı", nav_settings: "Ayarlar",
        common_save: "Kaydet", common_back: "Geri", common_cancel: "İptal", common_delete: "Sil",
        common_edit: "Düzenle", common_saved: "Kaydedildi!", common_search: "Ara...",
        add_title: "Bağlantı Ekle", add_clear: "Temizle", add_paste: "Panodan Yapıştır",
        add_url_label: "URL", add_title_label: "Başlık", add_optional: "(Opsiyonel)",
        add_ai_waiting: "Link bekleniyor...", add_ai_analyzing: "Analiz ediliyor...",
        add_ai_detected: "Kategori tespit edildi", add_reminder_toggle: "Hatırlatıcı Ekle",
        add_reminder_desc: "Daha sonra okumak için", add_category_label: "Kategori",
        reminder_date: "Tarih", reminder_time: "Saat", reminder_repeat: "Tekrarla",
        repeat_none: "Tek Seferlik", repeat_daily: "Her Gün", repeat_weekly: "Her Hafta", repeat_monthly: "Her Ay",
        add_cat_new: "Yeni", cat_title: "Kategoriler", cat_general: "Genel",
        cat_technology: "Teknoloji", cat_sports: "Spor", cat_shopping: "Alışveriş", cat_news: "Haberler",
        cat_video: "Video", cat_social: "Sosyal", cat_education: "Eğitim", cat_finance: "Finans",
        cat_ai: "Yapay Zeka", cat_games: "Oyunlar", cat_health: "Sağlık",
        cat_entertainment: "Eğlence", cat_music: "Müzik", cat_travel: "Seyahat",
        cat_food: "Yemek", cat_business: "İş", cat_communication: "İletişim",
        cat_tools: "Araçlar", cat_photography: "Fotoğraf", cat_design: "Tasarım",
        cat_science: "Bilim", cat_real_estate: "Emlak", cat_weather: "Hava Durumu",
        cat_books: "Kitaplar", cat_government: "Devlet",
        time_now: "Şimdi", time_min: "dk", time_hour: "sa", time_day: "g",
        toast_permission_needed: "Bildirim izni gerekli!", toast_update: "Yeni sürüm mevcut!", toast_installed: "Uygulama yüklendi!",
        toast_link_not_found: "Link bulunamadı", toast_url_title_req: "URL ve başlık gerekli",
        toast_update_fail: "Güncelleme başarısız", toast_delete_fail: "Silme başarısız", toast_link_updated: "Link güncellendi!",
        toast_file_error: "Dosya okunamadı!", toast_no_export: "Dışa aktarılacak link yok!", toast_export_success: "link dışa aktarıldı!",
        toast_url_req: "URL gerekli!", toast_url_invalid: "Geçersiz URL!", toast_cat_added: "Kategori eklendi!",
        toast_import_success: "link içe aktarıldı!", add_ai_failed: "Kategori tespit edilemedi",
        pwa_install_btn: "Yükle", pwa_install_desc: "Ana ekrana ekle",
        list_title: "Keeperlink", search_placeholder: "Linklerde ara...",
        filter_all: "Tümü", section_library: "Kütüphanem", empty_state: "Henüz link yok.",
        empty_state_desc: "İlk linkinizi eklemek için + butonuna tıklayın",
        settings_title: "Ayarlar", profile_plan: "Pro Plan", profile_manage: "Planı Yönet",
        group_ai: "AI ve Özellikler", setting_auto_cat: "Otomatik Kategori",
        setting_auto_cat_desc: "Linkleri AI ile düzenle", setting_daily_notif: "Günlük Bildirimler",
        setting_daily_notif_desc: "Her gün 13:00'da hatırlatır", group_general: "Genel",
        setting_lang: "Dil Seçimi", setting_theme: "Görünüm", theme_dark: "Koyu Mod",
        theme_light: "Açık Mod", group_support: "Destek", setting_help: "Yardım Merkezi",
        setting_privacy: "Gizlilik Politikası", setting_import: "İçe Aktar",
        setting_import_desc: "Instagram, yer imleri vb.", setting_export: "Dışa Aktar",
        logout: "Çıkış Yap", groups_title: "Gruplarım", groups_empty: "Henüz grup yok.",
        groups_create: "Grup Oluştur", groups_join: "Gruba Katıl", group_members: "üye",
        group_links: "paylaşılan link", reminders_title: "Hatırlatıcılar",
        reminders_intro: "Linklerinizi ne zaman gözden geçirmek istersiniz?",
        day_week: "Gün Seçin", sort_newest: "En Yeni", sort_oldest: "En Eski",
        sort_az: "A-Z", sort_za: "Z-A", toast_link_saved: "Link kaydedildi!",
        toast_link_deleted: "Link silindi", toast_copied: "Kopyalandı!",
        confirm_delete: "Bu linki silmek istediğinize emin misiniz?",
        login_required: "Giriş Gerekli", login_btn: "Giriş Yap",
        groups_login_hint: "Grup özelliklerini kullanmak için giriş yapmalısınız.",
        groups_empty_desc: "Grup oluşturun veya bir gruba katılın",
        notification_test: "Bildirim Testi", notification_test_desc: "Bildirimlerin çalışıp çalışmadığını test edin",
        test_btn: "Test Et", select_day_hint: "Hatırlatıcı eklemek için bir gün seçin",
        reminders_for: "Hatırlatıcıları", add_btn: "Ekle", no_reminders: "Bu gün için hatırlatıcı yok",
        hour_label: "Saat", category_label: "Kategori", all_links: "Tüm Linkler",
        test_sent: "Test bildirimi gönderildi!", reminder_added: "Hatırlatıcı eklendi!",
        reminder_deleted: "Hatırlatıcı silindi", select_time: "Saat seçin!",
        group_name_label: "Grup Adı", invite_code_label: "Davet Kodu", group_detail: "Grup Detayı",
        edit_link_title: "Link Düzenle", import_title: "İçe Aktar", import_drop_hint: "Dosyayı sürükleyin veya tıklayın",
        share_link_title: "Link Paylaş", share_link_hint: "Gruba paylaşmak istediğiniz linki seçin:",
        auth_welcome: "Linklerinizi her yerden yönetin", auth_no_account: "Hesabınız yok mu?", auth_has_account: "Zaten hesabınız var mı?", register_btn: "Kayıt Ol",
        folders_title: "Klasörler", new_folder: "Yeni Klasör", edit_folder: "Klasörü Düzenle", folder_name: "Klasör Adı", theme_color: "Tema Rengi", login_title: "Giriş Yapın", login_subtitle: "Linklerinizi senkronize edin",
        chat_welcome: `<b>Merhaba! Ben KeeperBot 🤖</b><br><br>Size şu konularda yardımcı olabilirim:<br>
• <b>sayı</b> - Kategori istatistikleri<br>
• <b>[kategori]</b> - Kategorideki linkler<br>
• <b>link öner</b> - Rastgele link önerisi<br>
• <b>ara [kelime]</b> - Link arama`,
        stats_title: "İstatistikler", stat_total_links: "Toplam Link", stat_folders: "Klasör", stat_categories: "Kategori",
        stat_dist: "Kategori Dağılımı", stat_weekly: "Haftalık Trend", stat_recent: "Son Eklenenler",
        stat_no_links: "Henüz link yok", stat_no_recent: "Henüz link yok",
        days: {
            mon: { s: 'Pzt', l: 'P', f: 'Pazartesi' }, tue: { s: 'Sal', l: 'S', f: 'Salı' },
            wed: { s: 'Çar', l: 'Ç', f: 'Çarşamba' }, thu: { s: 'Per', l: 'P', f: 'Perşembe' },
            fri: { s: 'Cum', l: 'C', f: 'Cuma' }, sat: { s: 'Cmt', l: 'C', f: 'Cumartesi' },
            sun: { s: 'Paz', l: 'P', f: 'Pazar' }
        }
    },
    en: {
        nav_home: "Home", nav_groups: "Groups", nav_reminders: "Reminders", nav_settings: "Settings",
        common_save: "Save", common_back: "Back", common_cancel: "Cancel", common_delete: "Delete",
        common_edit: "Edit", common_saved: "Saved!", common_search: "Search...",
        add_title: "Add Link", add_clear: "Clear", add_paste: "Paste from Clipboard",
        add_url_label: "URL", add_title_label: "Title", add_optional: "(Optional)",
        add_ai_waiting: "Waiting for link...", add_ai_analyzing: "Analyzing...",
        add_ai_detected: "Category detected", add_reminder_toggle: "Add Reminder",
        add_reminder_desc: "Read later", add_category_label: "Category",
        reminder_date: "Date", reminder_time: "Time", reminder_repeat: "Repeat",
        repeat_none: "One Time", repeat_daily: "Daily", repeat_weekly: "Weekly", repeat_monthly: "Monthly",
        add_cat_new: "New", cat_title: "Categories", cat_general: "General",
        cat_technology: "Technology", cat_sports: "Sports", cat_shopping: "Shopping", cat_news: "News",
        cat_video: "Video", cat_social: "Social", cat_education: "Education", cat_finance: "Finance",
        cat_ai: "AI", cat_games: "Games", cat_health: "Health",
        cat_entertainment: "Entertainment", cat_music: "Music", cat_travel: "Travel",
        cat_food: "Food & Drink", cat_business: "Business", cat_communication: "Communication",
        cat_tools: "Tools", cat_photography: "Photography", cat_design: "Design",
        cat_science: "Science", cat_real_estate: "Real Estate", cat_weather: "Weather",
        cat_books: "Books", cat_government: "Government",
        time_now: "Just now", time_min: "m", time_hour: "h", time_day: "d",
        toast_permission_needed: "Notification permission required!", toast_update: "New version available!", toast_installed: "App installed!",
        toast_link_not_found: "Link not found", toast_url_title_req: "URL and title required",
        toast_update_fail: "Update failed", toast_delete_fail: "Delete failed", toast_link_updated: "Link updated!",
        toast_file_error: "File read error!", toast_no_export: "No links to export!", toast_export_success: "links exported!",
        toast_url_req: "URL required!", toast_url_invalid: "Invalid URL!", toast_cat_added: "Category added!",
        toast_import_success: "links imported!", add_ai_failed: "Category detection failed",
        pwa_install_btn: "Install", pwa_install_desc: "Add to Home Screen",
        list_title: "Keeperlink", search_placeholder: "Search links...",
        filter_all: "All", section_library: "My Library", empty_state: "No links yet.",
        empty_state_desc: "Tap + to add your first link",
        settings_title: "Settings", profile_plan: "Pro Plan", profile_manage: "Manage Plan",
        group_ai: "AI & Features", setting_auto_cat: "Auto Categorization",
        setting_auto_cat_desc: "Organize links with AI", setting_daily_notif: "Daily Notifications",
        setting_daily_notif_desc: "Remind every day at 13:00", group_general: "General",
        setting_lang: "Language", setting_theme: "Appearance", theme_dark: "Dark Mode",
        theme_light: "Light Mode", group_support: "Support", setting_help: "Help Center",
        setting_privacy: "Privacy Policy", setting_import: "Import",
        setting_import_desc: "Instagram, bookmarks, etc.", setting_export: "Export",
        logout: "Log Out", groups_title: "My Groups", groups_empty: "No groups yet.",
        groups_create: "Create Group", groups_join: "Join Group", group_members: "members",
        group_links: "shared links", reminders_title: "Reminders",
        reminders_intro: "When would you like to review your links?",
        day_week: "Select Day", sort_newest: "Newest", sort_oldest: "Oldest",
        sort_az: "A-Z", sort_za: "Z-A", toast_link_saved: "Link saved!",
        toast_link_deleted: "Link deleted", toast_copied: "Copied!",
        confirm_delete: "Are you sure you want to delete this link?",
        login_required: "Login Required", login_btn: "Log In",
        groups_login_hint: "You need to log in to use group features.",
        groups_empty_desc: "Create a group or join one",
        notification_test: "Notification Test", notification_test_desc: "Test if notifications are working",
        test_btn: "Test", select_day_hint: "Select a day to add reminders",
        reminders_for: "Reminders", add_btn: "Add", no_reminders: "No reminders for this day",
        hour_label: "Time", category_label: "Category", all_links: "All Links",
        test_sent: "Test notification sent!", reminder_added: "Reminder added!",
        reminder_deleted: "Reminder deleted", select_time: "Select time!",
        group_name_label: "Group Name", invite_code_label: "Invite Code", group_detail: "Group Details",
        edit_link_title: "Edit Link", import_title: "Import", import_drop_hint: "Drag file here or click",
        share_link_title: "Share Link", share_link_hint: "Select a link to share with the group:",
        auth_welcome: "Manage your links anywhere", auth_no_account: "Don't have an account?", auth_has_account: "Already have an account?", register_btn: "Register",
        folders_title: "Folders", new_folder: "New Folder", edit_folder: "Edit Folder", folder_name: "Folder Name", theme_color: "Theme Color", login_title: "Log In", login_subtitle: "Sync your links",
        chat_welcome: `<b>Hello! I'm KeeperBot 🤖</b><br><br>I can help you with:<br>
• <b>count</b> - Category statistics<br>
• <b>[category]</b> - Links in category<br>
• <b>suggest link</b> - Random link suggestion<br>
• <b>search [word]</b> - Search links`,
        stats_title: "Statistics", stat_total_links: "Total Links", stat_folders: "Folders", stat_categories: "Categories",
        stat_dist: "Category Distribution", stat_weekly: "Weekly Trend", stat_recent: "Recently Added",
        stat_no_links: "No links yet", stat_no_recent: "No recent links",
        days: {
            mon: { s: 'Mon', l: 'M', f: 'Monday' }, tue: { s: 'Tue', l: 'T', f: 'Tuesday' },
            wed: { s: 'Wed', l: 'W', f: 'Wednesday' }, thu: { s: 'Thu', l: 'T', f: 'Thursday' },
            fri: { s: 'Fri', l: 'F', f: 'Friday' }, sat: { s: 'Sat', l: 'S', f: 'Saturday' },
            sun: { s: 'Sun', l: 'S', f: 'Sunday' }
        }
    },
    de: {
        nav_home: "Startseite", nav_groups: "Gruppen", nav_reminders: "Erinnerungen", nav_settings: "Einstellungen",
        common_save: "Speichern", common_back: "Zurück", common_cancel: "Abbrechen", common_delete: "Löschen",
        common_edit: "Bearbeiten", common_saved: "Gespeichert!", common_search: "Suchen...",
        add_title: "Link hinzufügen", add_clear: "Löschen", add_paste: "Aus Zwischenablage einfügen",
        add_url_label: "URL", add_title_label: "Titel", add_optional: "(Optional)",
        add_ai_waiting: "Warte auf Link...", add_ai_analyzing: "Analysiere...",
        add_ai_detected: "Kategorie erkannt", add_reminder_toggle: "Erinnerung hinzufügen",
        add_reminder_desc: "Später lesen", add_category_label: "Kategorie",
        reminder_date: "Datum", reminder_time: "Zeit", reminder_repeat: "Wiederholen",
        repeat_none: "Einmalig", repeat_daily: "Täglich", repeat_weekly: "Wöchentlich", repeat_monthly: "Monatlich",
        add_cat_new: "Neu", cat_title: "Kategorien", cat_general: "Allgemein",
        cat_technology: "Technologie", cat_sports: "Sport", cat_shopping: "Einkaufen", cat_news: "Nachrichten",
        cat_video: "Video", cat_social: "Sozial", cat_education: "Bildung", cat_finance: "Finanzen",
        cat_ai: "KI", cat_games: "Spiele",
        time_now: "Jetzt", time_min: "m", time_hour: "h", time_day: "t",
        toast_permission_needed: "Benachrichtigungserlaubnis erforderlich!", toast_update: "Neue Version verfügbar!", toast_installed: "App installiert!",
        toast_link_not_found: "Link nicht gefunden", toast_url_title_req: "URL und Titel erforderlich",
        toast_update_fail: "Aktualisierung fehlgeschlagen", toast_delete_fail: "Löschen fehlgeschlagen", toast_link_updated: "Link aktualisiert!",
        toast_file_error: "Dateilesefehler!", toast_no_export: "Keine Links zum Exportieren!", toast_export_success: "Links exportiert!",
        toast_url_req: "URL erforderlich!", toast_url_invalid: "Ungültige URL!", toast_cat_added: "Kategorie hinzugefügt!",
        toast_import_success: "Links importiert!", add_ai_failed: "Kategorieerkennung fehlgeschlagen",
        pwa_install_btn: "Installieren", pwa_install_desc: "Zum Startbildschirm",
        list_title: "Keeperlink", search_placeholder: "Links suchen...",
        filter_all: "Alle", section_library: "Meine Bibliothek", empty_state: "Noch keine Links.",
        empty_state_desc: "Tippe + um deinen ersten Link hinzuzufügen",
        settings_title: "Einstellungen", profile_plan: "Pro-Plan", profile_manage: "Plan verwalten",
        group_ai: "KI & Funktionen", setting_auto_cat: "Automatische Kategorisierung",
        setting_auto_cat_desc: "Links mit KI organisieren", setting_daily_notif: "Tägliche Benachrichtigungen",
        setting_daily_notif_desc: "Täglich um 13:00 erinnern", group_general: "Allgemein",
        setting_lang: "Sprache", setting_theme: "Erscheinung", theme_dark: "Dunkler Modus",
        theme_light: "Heller Modus", group_support: "Support", setting_help: "Hilfezentrum",
        setting_privacy: "Datenschutz", setting_import: "Importieren",
        setting_import_desc: "Instagram, Lesezeichen usw.", setting_export: "Exportieren",
        logout: "Abmelden", groups_title: "Meine Gruppen", groups_empty: "Noch keine Gruppen.",
        groups_create: "Gruppe erstellen", groups_join: "Gruppe beitreten", group_members: "Mitglieder",
        group_links: "geteilte Links", reminders_title: "Erinnerungen",
        reminders_intro: "Wann möchten Sie Ihre Links überprüfen?",
        day_week: "Tag wählen", sort_newest: "Neueste", sort_oldest: "Älteste",
        sort_az: "A-Z", sort_za: "Z-A", toast_link_saved: "Link gespeichert!",
        toast_link_deleted: "Link gelöscht", toast_copied: "Kopiert!",
        confirm_delete: "Sind Sie sicher, dass Sie diesen Link löschen möchten?",
        login_required: "Anmeldung erforderlich", login_btn: "Anmelden",
        groups_login_hint: "Sie müssen sich anmelden, um Gruppenfunktionen zu nutzen.",
        groups_empty_desc: "Erstellen Sie eine Gruppe oder treten Sie einer bei",
        notification_test: "Benachrichtigungstest", notification_test_desc: "Testen Sie, ob Benachrichtigungen funktionieren",
        test_btn: "Testen", select_day_hint: "Wählen Sie einen Tag für Erinnerungen",
        reminders_for: "Erinnerungen", add_btn: "Hinzufügen", no_reminders: "Keine Erinnerungen für diesen Tag",
        hour_label: "Zeit", category_label: "Kategorie", all_links: "Alle Links",
        test_sent: "Testbenachrichtigung gesendet!", reminder_added: "Erinnerung hinzugefügt!",
        reminder_deleted: "Erinnerung gelöscht", select_time: "Zeit wählen!",
        group_name_label: "Gruppenname", invite_code_label: "Einladungscode", group_detail: "Gruppendetails",
        edit_link_title: "Link bearbeiten", import_title: "Importieren", import_drop_hint: "Datei hierher ziehen oder klicken",
        share_link_title: "Link teilen", share_link_hint: "Wählen Sie einen Link zum Teilen:",
        auth_welcome: "Verwalten Sie Ihre Links überall", auth_no_account: "Kein Konto?", auth_has_account: "Haben Sie bereits ein Konto?", register_btn: "Registrieren",
        folders_title: "Ordner", new_folder: "Neuer Ordner", edit_folder: "Ordner bearbeiten", folder_name: "Ordnername", theme_color: "Themenfarbe", login_title: "Anmelden", login_subtitle: "Synchronisieren Sie Ihre Links",
        chat_welcome: `<b>Hallo! Ich bin KeeperBot 🤖</b><br><br>Ich kann Ihnen helfen mit:<br>
• <b>anzahl</b> - Kategoriestatistiken<br>
• <b>[kategorie]</b> - Links in Kategorie<br>
• <b>link vorschlagen</b> - Zufälliger Link<br>
• <b>suche [wort]</b> - Links suchen`,
        stats_title: "Statistiken", stat_total_links: "Gesamtlinks", stat_folders: "Ordner", stat_categories: "Kategorien",
        stat_dist: "Kategorienverteilung", stat_weekly: "Wochentrend", stat_recent: "Zuletzt hinzugefügt",
        stat_no_links: "Noch keine Links", stat_no_recent: "Keine aktuellen Links",
        days: {
            mon: { s: 'Mo', l: 'M', f: 'Montag' }, tue: { s: 'Di', l: 'D', f: 'Dienstag' },
            wed: { s: 'Mi', l: 'M', f: 'Mittwoch' }, thu: { s: 'Do', l: 'D', f: 'Donnerstag' },
            fri: { s: 'Fr', l: 'F', f: 'Freitag' }, sat: { s: 'Sa', l: 'S', f: 'Samstag' },
            sun: { s: 'So', l: 'S', f: 'Sonntag' }
        }
    },
    fr: {
        nav_home: "Accueil", nav_groups: "Groupes", nav_reminders: "Rappels", nav_settings: "Paramètres",
        common_save: "Enregistrer", common_back: "Retour", common_cancel: "Annuler", common_delete: "Supprimer",
        common_edit: "Modifier", common_saved: "Enregistré!", common_search: "Rechercher...",
        add_title: "Ajouter un lien", add_clear: "Effacer", add_paste: "Coller du presse-papiers",
        add_url_label: "URL", add_title_label: "Titre", add_optional: "(Optionnel)",
        add_ai_waiting: "En attente du lien...", add_ai_analyzing: "Analyse...",
        add_ai_detected: "Catégorie détectée", add_reminder_toggle: "Ajouter un rappel",
        add_reminder_desc: "Lire plus tard", add_category_label: "Catégorie",
        reminder_date: "Date", reminder_time: "Heure", reminder_repeat: "Répéter",
        repeat_none: "Une fois", repeat_daily: "Tous les jours", repeat_weekly: "Toutes les semaines", repeat_monthly: "Tous les mois",
        add_cat_new: "Nouveau", cat_title: "Catégories", cat_general: "Général",
        cat_technology: "Technologie", cat_sports: "Sports", cat_shopping: "Achats", cat_news: "Actualités",
        cat_video: "Vidéo", cat_social: "Social", cat_education: "Éducation", cat_finance: "Finance",
        cat_ai: "IA", cat_games: "Jeux",
        time_now: "Maintenant", time_min: "m", time_hour: "h", time_day: "j",
        toast_permission_needed: "Permission de notification requise!", toast_update: "Nouvelle version disponible!", toast_installed: "Application installée!",
        toast_link_not_found: "Lien non trouvé", toast_url_title_req: "URL et titre requis",
        toast_update_fail: "Échec de la mise à jour", toast_delete_fail: "Échec de la suppression", toast_link_updated: "Lien mis à jour!",
        toast_file_error: "Erreur de lecture du fichier!", toast_no_export: "Aucun lien à exporter!", toast_export_success: "liens exportés!",
        toast_url_req: "URL requise!", toast_url_invalid: "URL invalide!", toast_cat_added: "Catégorie ajoutée!",
        toast_import_success: "liens importés!", add_ai_failed: "Détection de catégorie échouée",
        pwa_install_btn: "Installer", pwa_install_desc: "Ajouter à l'écran d'accueil",
        list_title: "Keeperlink", search_placeholder: "Rechercher des liens...",
        filter_all: "Tous", section_library: "Ma Bibliothèque", empty_state: "Pas encore de liens.",
        empty_state_desc: "Appuyez sur + pour ajouter votre premier lien",
        settings_title: "Paramètres", profile_plan: "Plan Pro", profile_manage: "Gérer le plan",
        group_ai: "IA & Fonctionnalités", setting_auto_cat: "Catégorisation Auto",
        setting_auto_cat_desc: "Organiser les liens avec l'IA", setting_daily_notif: "Notifications Quotidiennes",
        setting_daily_notif_desc: "Rappel tous les jours à 13h", group_general: "Général",
        setting_lang: "Langue", setting_theme: "Apparence", theme_dark: "Mode Sombre",
        theme_light: "Mode Clair", group_support: "Support", setting_help: "Centre d'aide",
        setting_privacy: "Politique de confidentialité", setting_import: "Importer",
        setting_import_desc: "Instagram, favoris, etc.", setting_export: "Exporter",
        logout: "Déconnexion", groups_title: "Mes Groupes", groups_empty: "Pas encore de groupes.",
        groups_create: "Créer un groupe", groups_join: "Rejoindre un groupe", group_members: "membres",
        group_links: "liens partagés", reminders_title: "Rappels",
        reminders_intro: "Quand souhaitez-vous revoir vos liens?",
        day_week: "Choisir le jour", sort_newest: "Plus récent", sort_oldest: "Plus ancien",
        sort_az: "A-Z", sort_za: "Z-A", toast_link_saved: "Lien enregistré!",
        toast_link_deleted: "Lien supprimé", toast_copied: "Copié!",
        confirm_delete: "Êtes-vous sûr de vouloir supprimer ce lien?",
        login_required: "Connexion requise", login_btn: "Se connecter",
        groups_login_hint: "Vous devez vous connecter pour utiliser les fonctionnalités de groupe.",
        groups_empty_desc: "Créez un groupe ou rejoignez-en un",
        notification_test: "Test de notification", notification_test_desc: "Testez si les notifications fonctionnent",
        test_btn: "Tester", select_day_hint: "Sélectionnez un jour pour ajouter des rappels",
        reminders_for: "Rappels", add_btn: "Ajouter", no_reminders: "Pas de rappels pour ce jour",
        hour_label: "Heure", category_label: "Catégorie", all_links: "Tous les liens",
        test_sent: "Notification de test envoyée!", reminder_added: "Rappel ajouté!",
        reminder_deleted: "Rappel supprimé", select_time: "Choisir l'heure!",
        group_name_label: "Nom du groupe", invite_code_label: "Code d'invitation", group_detail: "Détails du groupe",
        edit_link_title: "Modifier le lien", import_title: "Importer", import_drop_hint: "Glissez le fichier ici ou cliquez",
        share_link_title: "Partager le lien", share_link_hint: "Sélectionnez un lien à partager:",
        auth_welcome: "Gérez vos liens partout", auth_no_account: "Pas de compte ?", auth_has_account: "Vous avez déjà un compte ?", register_btn: "S'inscrire",
        folders_title: "Dossiers", new_folder: "Nouveau dossier", edit_folder: "Modifier le dossier", folder_name: "Nom du dossier", theme_color: "Couleur du thème", login_title: "Connexion", login_subtitle: "Synchronisez vos liens",
        chat_welcome: `<b>Bonjour! Je suis KeeperBot 🤖</b><br><br>Je peux vous aider avec:<br>
• <b>nombre</b> - Statistiques des catégories<br>
• <b>[catégorie]</b> - Liens dans la catégorie<br>
• <b>suggérer lien</b> - Suggestion de lien<br>
• <b>chercher [mot]</b> - Rechercher des liens`,
        stats_title: "Statistiques", stat_total_links: "Total liens", stat_folders: "Dossiers", stat_categories: "Catégories",
        stat_dist: "Distribution des catégories", stat_weekly: "Tendance hebdomadaire", stat_recent: "Récemment ajoutés",
        stat_no_links: "Pas encore de liens", stat_no_recent: "Pas de liens récents",
        days: {
            mon: { s: 'Lun', l: 'L', f: 'Lundi' }, tue: { s: 'Mar', l: 'M', f: 'Mardi' },
            wed: { s: 'Mer', l: 'M', f: 'Mercredi' }, thu: { s: 'Jeu', l: 'J', f: 'Jeudi' },
            fri: { s: 'Ven', l: 'V', f: 'Vendredi' }, sat: { s: 'Sam', l: 'S', f: 'Samedi' },
            sun: { s: 'Dim', l: 'D', f: 'Dimanche' }
        }
    }
};

// ========================================
// State Management
// ========================================
const state = {
    currentPage: 'home',
    currentFilter: 'all',
    currentSort: 'newest',
    searchQuery: '',
    links: [],
    categories: [],
    groups: []
};

// ========================================
// Utility Functions
// ========================================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function getLanguage() {
    return localStorage.getItem(CONFIG.storage.language) || CONFIG.defaultLang;
}

function setLanguage(lang) {
    localStorage.setItem(CONFIG.storage.language, lang);
    applyLanguage();
    // Sayfayı yeniden render et ki tüm dinamik metinler güncellensin
    renderPage(state.currentPage);
}

function getText(key) {
    const lang = getLanguage();
    return TRANSLATIONS[lang]?.[key] || TRANSLATIONS.tr[key] || key;
}

function getDayName(dayId, type = 'f') {
    const lang = getLanguage();
    const days = TRANSLATIONS[lang]?.days || TRANSLATIONS.tr.days;
    return days[dayId]?.[type] || dayId;
}

function getCategoryName(category) {
    const key = 'cat_' + category.toLowerCase();
    const text = getText(key);
    return text !== key ? text : category;
}

function applyLanguage() {
    document.documentElement.lang = getLanguage();
    $$('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = getText(key);
        if (el.hasAttribute('data-i18n-html')) {
            el.innerHTML = text;
        } else if (el.tagName === 'INPUT' && el.placeholder) {
            el.placeholder = text;
        } else {
            el.textContent = text;
        }
    });
}

// Theme Management
function initTheme() {
    const saved = localStorage.getItem(CONFIG.storage.theme);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
}

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(CONFIG.storage.theme, isDark ? 'dark' : 'light');
    return isDark;
}

// Accent Color
function getAccentColor() {
    return localStorage.getItem('keeperlink_accent') || '#2563eb';
}

function setAccentColor(color) {
    localStorage.setItem('keeperlink_accent', color);
    applyAccentColor(color);
}

function applyAccentColor(color) {
    const hsl = hexToHSL(color);
    const root = document.documentElement;

    // Set primary color variables
    root.style.setProperty('--primary', color);
    root.style.setProperty('--primary-dark', adjustLightness(color, -15));
    root.style.setProperty('--primary-light', adjustLightness(color, 15));
    root.style.setProperty('--primary-50', color + '0d');
    root.style.setProperty('--primary-100', color + '1a');
}

function hexToHSL(hex) {
    let r = parseInt(hex.slice(1, 3), 16) / 255;
    let g = parseInt(hex.slice(3, 5), 16) / 255;
    let b = parseInt(hex.slice(5, 7), 16) / 255;

    let max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        let d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
            case g: h = ((b - r) / d + 2) / 6; break;
            case b: h = ((r - g) / d + 4) / 6; break;
        }
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
}

function adjustLightness(hex, amount) {
    let r = parseInt(hex.slice(1, 3), 16);
    let g = parseInt(hex.slice(3, 5), 16);
    let b = parseInt(hex.slice(5, 7), 16);

    r = Math.max(0, Math.min(255, r + amount));
    g = Math.max(0, Math.min(255, g + amount));
    b = Math.max(0, Math.min(255, b + amount));

    return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

// ========================================
// Data Management
// ========================================
function getLinks() {
    try {
        const raw = localStorage.getItem(CONFIG.storage.links);
        return raw ? JSON.parse(raw) : [];
    } catch { return []; }
}

function saveLinks(links) {
    localStorage.setItem(CONFIG.storage.links, JSON.stringify(links));
    state.links = links;
}

function addLink(url, title, category, reminder = null) {
    const links = getLinks();
    const link = {
        id: Date.now().toString(),
        url: sanitizeUrl(url),
        title: sanitizeText(title) || extractDomain(url),
        category: category || 'General',
        reminder: reminder ? {
            active: true,
            date: reminder.date,
            time: reminder.time,
            repeat: reminder.repeat || 'none',
            lastNotified: null
        } : null,
        createdAt: new Date().toISOString()
    };
    links.unshift(link);
    saveLinks(links);
    return link;
}

function updateLink(id, updates) {
    const links = getLinks();
    const idx = links.findIndex(l => String(l.id) === String(id));
    if (idx !== -1) {
        links[idx] = { ...links[idx], ...updates };
        saveLinks(links);
    }
}

function deleteLink(id) {
    const links = getLinks().filter(l => String(l.id) !== String(id));
    saveLinks(links);
}

function getCategories() {
    try {
        const raw = localStorage.getItem(CONFIG.storage.categories);
        let cats = raw ? JSON.parse(raw) : [{ id: 'general', name: 'General', type: 'default' }];
        if (!cats.find(c => c.id === 'general')) {
            cats.unshift({ id: 'general', name: 'General', type: 'default' });
        }
        return cats;
    } catch { return [{ id: 'general', name: 'General', type: 'default' }]; }
}

function saveCategory(name) {
    const cats = getCategories();
    if (cats.some(c => c.name.toLowerCase() === name.toLowerCase())) return null;
    const newCat = { id: 'cat_' + Date.now(), name: sanitizeText(name), type: 'custom' };
    cats.push(newCat);
    localStorage.setItem(CONFIG.storage.categories, JSON.stringify(cats));
    return newCat;
}

function deleteCategory(id) {
    let cats = getCategories().filter(c => c.id !== id);
    localStorage.setItem(CONFIG.storage.categories, JSON.stringify(cats));
}

// Folders
function getFolders() {
    try {
        const raw = localStorage.getItem('keeperlink_folders');
        return raw ? JSON.parse(raw) : [];
    } catch { return []; }
}

function saveFolders(folders) {
    localStorage.setItem('keeperlink_folders', JSON.stringify(folders));
    state.folders = folders;
}

function createFolder(name, parentId = null, color = null) {
    const folders = getFolders();
    const folder = {
        id: 'folder_' + Date.now(),
        name: sanitizeText(name),
        parentId: parentId,
        color: color || '#2563eb',
        createdAt: new Date().toISOString()
    };
    folders.push(folder);
    saveFolders(folders);
    return folder;
}

function updateFolder(id, updates) {
    const folders = getFolders();
    const idx = folders.findIndex(f => f.id === id);
    if (idx !== -1) {
        folders[idx] = { ...folders[idx], ...updates };
        saveFolders(folders);
        return folders[idx];
    }
    return null;
}

function deleteFolder(id) {
    // Move all links in this folder to no folder
    const links = getLinks();
    links.forEach(link => {
        if (link.folderId === id) {
            link.folderId = null;
        }
    });
    saveLinks(links);

    // Delete subfolders recursively
    const folders = getFolders();
    const toDelete = [id];
    const findChildren = (parentId) => {
        folders.forEach(f => {
            if (f.parentId === parentId) {
                toDelete.push(f.id);
                findChildren(f.id);
            }
        });
    };
    findChildren(id);

    const remaining = folders.filter(f => !toDelete.includes(f.id));
    saveFolders(remaining);
}

function moveLinkToFolder(linkId, folderId) {
    const links = getLinks();
    const idx = links.findIndex(l => String(l.id) === String(linkId));
    if (idx !== -1) {
        links[idx].folderId = folderId;
        saveLinks(links);
        return links[idx];
    }
    return null;
}

function getLinksInFolder(folderId) {
    return getLinks().filter(l => l.folderId === folderId);
}

function getFolderBreadcrumb(folderId) {
    const folders = getFolders();
    const breadcrumb = [];
    let current = folders.find(f => f.id === folderId);

    while (current) {
        breadcrumb.unshift(current);
        current = folders.find(f => f.id === current.parentId);
    }

    return breadcrumb;
}

// Groups
function getGroups() {
    try {
        const raw = localStorage.getItem(CONFIG.storage.groups);
        return raw ? JSON.parse(raw) : [];
    } catch { return []; }
}

function createGroup(name) {
    const groups = getGroups();
    const group = {
        id: 'grp_' + Date.now(),
        name: sanitizeText(name),
        inviteCode: generateInviteCode(),
        members: [{ id: 'me', name: 'Ben', isOwner: true }],
        sharedLinks: [],
        createdAt: new Date().toISOString()
    };
    groups.push(group);
    localStorage.setItem(CONFIG.storage.groups, JSON.stringify(groups));
    return group;
}

function generateInviteCode() {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// ========================================
// Security Functions
// ========================================
function sanitizeText(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function sanitizeUrl(url) {
    try {
        const parsed = new URL(url);
        if (!['http:', 'https:'].includes(parsed.protocol)) return '';
        return parsed.href;
    } catch { return ''; }
}

function extractDomain(url) {
    try {
        return new URL(url).hostname;
    } catch { return url; }
}

// ========================================
// AI Category Detection
// ========================================
// ========================================
// AI Category Detection
// ========================================
function detectCategory(url, title = '') {
    // Backend Logic is now Primary.
    // This function can be deprecated or used for very basic offline fallback.
    // Currently, we'll keep it as a minimal offline fallback for speed if network fails.

    const text = (url + ' ' + title).toLowerCase();

    const rules = [
        { name: 'Sports', keywords: ['spor', 'sport', 'nba', 'fifa', 'football', 'basketball', 'galatasaray', 'fenerbahce', 'besiktas'] },
        { name: 'Shopping', keywords: ['amazon', 'trendyol', 'hepsiburada', 'shop', 'store', 'buy', 'sale'] },
        { name: 'Technology', keywords: ['github', 'stackoverflow', 'tech', 'code', 'programming', 'developer', 'software'] },
        { name: 'News', keywords: ['news', 'haber', 'cnn', 'bbc', 'nytimes', 'guardian'] },
        { name: 'Video', keywords: ['youtube', 'vimeo', 'netflix', 'video', 'watch', 'stream'] },
        { name: 'Social', keywords: ['twitter', 'instagram', 'facebook', 'linkedin', 'reddit', 'tiktok'] },
        { name: 'Education', keywords: ['udemy', 'coursera', 'learn', 'course', 'tutorial', 'education'] },
        { name: 'Finance', keywords: ['bank', 'crypto', 'bitcoin', 'trading', 'invest', 'finance'] },
        { name: 'AI', keywords: ['openai', 'chatgpt', 'midjourney', 'ai', 'machine learning', 'gpt'] },
        { name: 'Games', keywords: ['steam', 'game', 'playstation', 'xbox', 'gaming', 'twitch'] }
    ];

    for (const rule of rules) {
        if (rule.keywords.some(k => text.includes(k))) {
            return rule.name;
        }
    }
    return null;
}

// ========================================
// Toast Notifications
// ========================================
function showToast(message, type = 'success') {
    const container = $('#toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-icon">
            <span class="material-symbols-rounded">${type === 'success' ? 'check_circle' : 'error'}</span>
        </div>
        <span class="toast-message">${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ========================================
// Modal Management
// ========================================
function openModal(modalId) {
    applyLanguage(); // Update translations before showing modal
    $('#modalBackdrop').classList.add('active');
    $(`#${modalId}`).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = $(`#${modalId}`);
    const backdrop = $('#modalBackdrop');

    // Add closing animation
    modal.classList.add('closing');
    backdrop.style.opacity = '0';

    // Remove after animation completes
    setTimeout(() => {
        modal.classList.remove('active', 'closing');
        backdrop.classList.remove('active');
        backdrop.style.opacity = '';
        document.body.style.overflow = '';
    }, 300);
}

function closeAllModals() {
    $$('.modal.active').forEach(m => {
        m.classList.add('closing');
        setTimeout(() => m.classList.remove('active', 'closing'), 300);
    });
    const backdrop = $('#modalBackdrop');
    backdrop.style.opacity = '0';
    setTimeout(() => {
        backdrop.classList.remove('active');
        backdrop.style.opacity = '';
        document.body.style.overflow = '';
    }, 300);
}

// ========================================
// Smart Categorization (1200+ Keywords - From Old App)
// ========================================
function detectCategoryLocal(url, title) {
    const text = (url + ' ' + (title || '')).toLowerCase();

    // Google's 25 Main Categories (Massive Keyword Mapping)
    // ORDER MATTERS: Specific categories come before generic ones
    const rules = [
        {
            name: 'Sports',
            keywords: [
                'spor', 'sport', 'mac', 'maç', 'ntvspor', 'trtspor', 'aspor', 'beinsports', 'mackolik',
                'fanatik', 'fotomac', 'sporx', 'goal.com', 'transfermarkt', 'eurosport', 'nba', 'f1', 'ufc',
                'galatasaray', 'fenerbahce', 'fenerbahçe', 'besiktas', 'beşiktaş', 'trabzonspor',
                'real madrid', 'barcelona', 'manchester', 'liverpool', 'arsenal', 'chelsea', 'bayern',
                'juventus', 'psg', 'premier league', 'laliga', 'bundesliga', 'champions league',
                'lakers', 'warriors', 'celtics', 'bulls', 'lebron', 'curry', 'euroleague',
                'nfl', 'super bowl', 'iddaa', 'nesine', 'misli', 'bilyoner', 'bahis', 'bet'
            ]
        },
        {
            name: 'AI',
            keywords: [
                'chatgpt', 'openai', 'gemini', 'bard', 'copilot', 'midjourney', 'dall-e', 'claude', 'anthropic',
                'huggingface', 'stable diffusion', 'leonardo.ai', 'yapay zeka', 'llm', 'generative ai',
                'perplexity', 'poe', 'quillbot', 'grammarly', 'deepl', 'sora', 'grok', 'mistral', 'llama',
                'elevenlabs', 'synthesia', 'heygen', 'cursor', 'phind', 'codeium', 'tabnine', 'replicate'
            ]
        },
        {
            name: 'Games',
            keywords: [
                'steam', 'epicgames', 'playstation', 'xbox', 'nintendo', 'twitch', 'discord', 'ign',
                'riot', 'valorant', 'minecraft', 'roblox', 'pubg', 'oyun', 'game', 'espor',
                'ea', 'ubisoft', 'activision', 'blizzard', 'rockstar', 'unity', 'unreal',
                'gta', 'fortnite', 'apex', 'csgo', 'counter strike', 'elden ring', 'zelda',
                'ps5', 'ps4', 'switch', 'kick.com', 'kick'
            ]
        },
        {
            name: 'Shopping',
            keywords: [
                'trendyol', 'hepsiburada', 'n11', 'amazon', 'ciceksepeti', 'boyner', 'beymen', 'zara',
                'h&m', 'mango', 'lcw', 'defacto', 'koton', 'mavi', 'nike', 'adidas', 'alisveris',
                'aliexpress', 'temu', 'ebay', 'walmart', 'flo', 'decathlon', 'puma', 'reebok',
                'bershka', 'stradivarius', 'modanisa', 'sefamerve', 'kitapyurdu', 'dr.com.tr'
            ]
        },
        {
            name: 'Finance',
            keywords: [
                'garanti', 'ziraat', 'isbank', 'akbank', 'yapikredi', 'halkbank', 'vakifbank', 'qnb',
                'enpara', 'papara', 'ininal', 'tosla', 'binance', 'btcturk', 'paribu', 'coinbase',
                'tradingview', 'investing', 'borsa', 'hisse', 'doviz', 'altin', 'crypto', 'bitcoin',
                'bank', 'kredi', 'ethereum', 'solana', 'forex', 'bloomberg', 'cnbc', 'bist'
            ]
        },
        {
            name: 'News',
            keywords: [
                'cnn', 'bbc', 'ntv', 'haberturk', 'hurriyet', 'milliyet', 'sozcu', 'cumhuriyet', 'sabah',
                'trt', 'haber', 'news', 'gazete', 't24', 'diken', 'medyascope', 'dw', 'reuters',
                'nytimes', 'guardian', 'ensonhaber', 'bundle', 'flipboard'
            ]
        },
        {
            name: 'Video',
            keywords: [
                'youtube', 'youtu.be', 'vimeo', 'dailymotion', 'netflix', 'spotify', 'disney', 'hbo',
                'blutv', 'exxen', 'amazon prime', 'mubi', 'apple music', 'deezer', 'soundcloud',
                'twitch.tv', 'kick.com'
            ]
        },
        {
            name: 'Social',
            keywords: [
                'facebook', 'instagram', 'twitter', 'x.com', 'tiktok', 'snapchat', 'pinterest',
                'linkedin', 'reddit', 'mastodon', 'threads', 'bluesky', 'tumblr'
            ]
        },
        {
            name: 'Technology',
            keywords: [
                'github', 'stackoverflow', 'vatan', 'teknosa', 'mediamarkt', 'apple', 'microsoft',
                'samsung', 'huawei', 'xiaomi', 'asus', 'intel', 'amd', 'nvidia', 'software', 'hardware',
                'yazilim', 'donanim', 'theverge', 'techcrunch', 'engadget', 'webtekno', 'shiftdelete',
                'donanimhaber', 'python', 'javascript', 'react', 'coding', 'programming'
            ]
        },
        {
            name: 'Education',
            keywords: [
                'udemy', 'coursera', 'khanacademy', 'edx', 'meb', 'yok', 'osym', 'universite', 'egitim',
                'pluralsight', 'codecademy', 'freecodecamp', 'duolingo', 'boun', 'itu', 'odtu',
                'datacamp', 'masterclass', 'ted.com', 'quizlet', 'brainly'
            ]
        },
        {
            name: 'Health',
            keywords: [
                'enabiz', 'e-nabiz', 'mhrs', 'acibadem', 'medicalpark', 'memorial', 'saglik', 'hastane',
                'doktor', 'randevu', 'ilac', 'health', 'hospital', 'medicine', 'medipol', 'psikolog',
                'terapi', 'doktortakvimi', 'webmd', 'mayoclinic'
            ]
        },
        {
            name: 'Travel',
            keywords: [
                'thy', 'turkishairlines', 'pegasus', 'booking', 'airbnb', 'hotels', 'trivago',
                'etstur', 'jolly', 'tatilbudur', 'seyahat', 'tatil', 'otel', 'ucak', 'bilet',
                'skyscanner', 'kayak', 'expedia', 'tripadvisor', 'uber', 'obilet', 'enuygun'
            ]
        },
        {
            name: 'Food & Drink',
            keywords: [
                'yemeksepeti', 'getir', 'trendyolyemek', 'migros', 'istegelsin', 'sok', 'a101', 'bim',
                'starbucks', 'mcdonalds', 'burgerking', 'kfc', 'dominos', 'yemek', 'food', 'restaurant',
                'tarif', 'mutfak', 'kahvedunyasi'
            ]
        },
        {
            name: 'Real Estate',
            keywords: [
                'sahibinden', 'emlakjet', 'hepsiemlak', 'zingat', 'emlak', 'konut', 'daire', 'kira',
                'satilik', 'kiralik', 'ev', 'airbnb', 'toki', 'tapu'
            ]
        },
        {
            name: 'Government',
            keywords: [
                'turkiye.gov.tr', 'edevlet', 'uyap', 'resmigazete', 'adalet', 'hukuk', 'mahkeme',
                'tbmm', 'mevzuat', 'cimer', '.gov.tr'
            ]
        },
        {
            name: 'Communication',
            keywords: [
                'whatsapp', 'telegram', 'signal', 'skype', 'zoom', 'slack', 'teams', 'discord'
            ]
        }
    ];

    for (const rule of rules) {
        if (rule.keywords.some(k => text.includes(k))) {
            return rule.name;
        }
    }

    return null; // No match - will fallback to API
}

// ========================================
// Page Rendering
// ========================================
function renderPage(page) {
    state.currentPage = page;
    const main = $('#mainContent');

    // Update nav
    $$('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    // Add page transition animation
    main.classList.add('page-enter');

    switch (page) {
        case 'home': renderHomePage(main); break;
        case 'groups': renderGroupsPage(main); break;
        case 'reminders': renderRemindersPage(main); break;
        case 'settings': renderSettingsPage(main); break;
    }
    applyLanguage();

    // Remove animation class after it completes
    setTimeout(() => main.classList.remove('page-enter'), 350);
}

function renderHomePage(container) {
    const links = getLinks();
    const folders = getFolders();
    const categories = [...new Set(links.map(l => l.category))].filter(Boolean);
    const currentFolderId = state.currentFolderId || null;
    const currentFolder = currentFolderId ? folders.find(f => f.id === currentFolderId) : null;

    // Get links for current folder (null = root)
    const folderLinks = links.filter(l => (l.folderId || null) === currentFolderId);
    // Get subfolders
    const subfolders = folders.filter(f => (f.parentId || null) === currentFolderId);

    // Build breadcrumb
    const breadcrumb = currentFolderId ? getFolderBreadcrumb(currentFolderId) : [];
    const breadcrumbHtml = currentFolderId ? `
        <div class="breadcrumb">
            <span class="breadcrumb-item" onclick="navigateToFolder(null)">
                <span class="material-symbols-rounded" style="font-size: 1rem;">home</span>
            </span>
            ${breadcrumb.map((f, i) => `
                <span class="material-symbols-rounded breadcrumb-separator" style="font-size: 0.75rem;">chevron_right</span>
                ${i === breadcrumb.length - 1
            ? `<span class="breadcrumb-current">${f.name}</span>`
            : `<span class="breadcrumb-item" onclick="navigateToFolder('${f.id}')">${f.name}</span>`
        }
            `).join('')}
        </div>
    ` : '';

    container.innerHTML = `
        ${breadcrumbHtml}
        <div class="search-wrapper">
            <span class="material-symbols-rounded search-icon">search</span>
            <input type="text" class="search-input" id="searchInput" placeholder="${getText('search_placeholder')}">
        </div>
        
        <!-- Folders moved to Menu/Drawer -->
        
        <div class="filter-chips" id="filterChips">
            <div class="chip active" data-filter="all">${getText('filter_all')}</div>
            ${categories.map(c => `<div class="chip" data-filter="${c}">${getCategoryName(c)}</div>`).join('')}
        </div>
        <div class="p-md">
            <h2 style="font-size: 1.125rem; margin-bottom: var(--space-md);" data-i18n="section_library">${getText('section_library')}</h2>
            <div id="linkList" class="flex flex-col gap-md"></div>
        </div>
    `;

    renderLinkList();
    setupHomeEvents();
}

// Navigate to folder
function navigateToFolder(folderId) {
    state.currentFolderId = folderId;
    renderPage('home');
}

// Open folder modal
function openFolderModal(folderId = null) {
    state.editingFolderId = folderId;
    const modal = $('#folderModal');
    const title = $('#folderModalTitle');
    const nameInput = $('#folderNameInput');

    if (folderId) {
        const folder = getFolders().find(f => f.id === folderId);
        title.textContent = 'Klasörü Düzenle';
        nameInput.value = folder?.name || '';
        // Set color
        $$('.folder-color-option').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.color === folder?.color);
        });
    } else {
        title.textContent = 'Yeni Klasör';
        nameInput.value = '';
        $$('.folder-color-option').forEach(opt => opt.classList.remove('active'));
        $('.folder-color-option').classList.add('active');
    }

    openModal('folderModal');
}

// Setup folder modal events - Deprecated/Removed
function setupFolderModalEvents() {
    // Folders removed based on user feedback.
}

function renderLinkList() {
    const container = $('#linkList');
    if (!container) return;

    let links = getLinks();

    // Filter by folder - Removed
    // const currentFolderId = state.currentFolderId || null;
    // links = links.filter(l => (l.folderId || null) === currentFolderId);

    // Filter by category
    if (state.currentFilter !== 'all') {
        links = links.filter(l => l.category === state.currentFilter);
    }

    // Search
    if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        links = links.filter(l =>
            l.title.toLowerCase().includes(q) ||
            l.url.toLowerCase().includes(q) ||
            l.category.toLowerCase().includes(q)
        );
    }

    // Sort
    switch (state.currentSort) {
        case 'oldest': links.sort((a, b) => a.id - b.id); break;
        case 'az': links.sort((a, b) => a.title.localeCompare(b.title)); break;
        case 'za': links.sort((a, b) => b.title.localeCompare(a.title)); break;
        default: links.sort((a, b) => b.id - a.id);
    }

    if (links.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">
                    <span class="material-symbols-rounded">link_off</span>
                </div>
                <h3 class="empty-state-title" data-i18n="empty_state">${getText('empty_state')}</h3>
                <p class="empty-state-desc" data-i18n="empty_state_desc">${getText('empty_state_desc')}</p>
            </div>
        `;
        return;
    }

    container.innerHTML = links.map(link => createLinkCard(link)).join('');
}

function createLinkCard(link) {
    const timeAgo = formatTimeAgo(link.createdAt);
    const gradient = getCategoryGradient(link.category);

    return `
        <div class="card-link" data-id="${link.id}">
            <div class="card-link-thumbnail" style="background: ${gradient};">
                <span class="material-symbols-rounded">link</span>
            </div>
            <div class="card-link-content">
                <a href="${link.url}" target="_blank" class="card-link-title">${link.title}</a>
                <p class="card-link-url">${extractDomain(link.url)}</p>
                <div class="card-link-meta">
                    <span class="card-link-category">
                        <span class="material-symbols-rounded" style="font-size: 0.625rem;">tag</span>
                        ${getCategoryName(link.category)}
                    </span>
                    <span class="card-link-time">${timeAgo}</span>
                </div>
            </div>
            <div class="flex flex-col gap-sm" style="margin-left: auto;">
                <button class="btn btn-icon btn-ghost edit-link-btn" data-id="${link.id}">
                    <span class="material-symbols-rounded" style="font-size: 1.25rem;">edit</span>
                </button>
                <button class="btn btn-icon btn-ghost delete-link-btn" data-id="${link.id}">
                    <span class="material-symbols-rounded" style="font-size: 1.25rem; color: var(--error);">delete</span>
                </button>
            </div>
        </div>
    `;
}

function getCategoryGradient(category) {
    const gradients = {
        'Technology': 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
        'Sports': 'linear-gradient(135deg, #10b981, #059669)',
        'Shopping': 'linear-gradient(135deg, #f59e0b, #d97706)',
        'News': 'linear-gradient(135deg, #ef4444, #dc2626)',
        'Video': 'linear-gradient(135deg, #ec4899, #db2777)',
        'Social': 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
        'Education': 'linear-gradient(135deg, #06b6d4, #0891b2)',
        'AI': 'linear-gradient(135deg, #667eea, #764ba2)',
        'Games': 'linear-gradient(135deg, #14b8a6, #0d9488)',
        'Finance': 'linear-gradient(135deg, #22c55e, #16a34a)',
        'Health': 'linear-gradient(135deg, #ef4444, #b91c1c)'
    };
    return gradients[category] || 'linear-gradient(135deg, var(--primary), var(--primary-dark))';
}

function formatTimeAgo(isoString) {
    const diff = Math.floor((Date.now() - new Date(isoString)) / 1000);
    if (diff < 60) return getText('time_now');
    if (diff < 3600) return `${Math.floor(diff / 60)}${getText('time_min')}`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}${getText('time_hour')}`;
    return `${Math.floor(diff / 86400)}${getText('time_day')}`;
}

function setupHomeEvents() {
    // Search with debounce for performance
    const debouncedSearch = debounce((value) => {
        state.searchQuery = value;
        renderLinkList();
    }, 200);

    $('#searchInput')?.addEventListener('input', (e) => {
        debouncedSearch(e.target.value);
    });

    // Filter chips
    $$('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            $$('.chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            state.currentFilter = chip.dataset.filter;
            renderLinkList();
        });
    });

    // Link actions (delegated)
    $('#linkList')?.addEventListener('click', (e) => {
        // Edit button
        const editBtn = e.target.closest('.edit-link-btn');
        if (editBtn) {
            e.preventDefault();
            e.stopPropagation();
            openEditLinkModal(editBtn.dataset.id);
            return;
        }

        // Delete button
        const deleteBtn = e.target.closest('.delete-link-btn');
        if (deleteBtn) {
            e.preventDefault();
            e.stopPropagation();
            if (confirm(getText('confirm_delete'))) {
                deleteLinkAsync(deleteBtn.dataset.id).then(() => {
                    renderPage('home');
                    showToast(getText('toast_link_deleted'));
                }).catch(() => {
                    showToast(getText('toast_delete_fail'), 'error');
                });
            }
        }
    });
}

// Edit Link Modal Functions
function openEditLinkModal(linkId) {
    const links = getLinks();
    const link = links.find(l => String(l.id) === String(linkId));
    if (!link) {
        showToast(getText('toast_link_not_found'), 'error');
        return;
    }

    // Populate form
    $('#editLinkId').value = link.id;
    $('#editUrlInput').value = link.url;
    $('#editTitleInput').value = link.title;

    // Populate category select
    const cats = getCategories();
    const select = $('#editCategorySelect');
    select.innerHTML = cats.map(c =>
        `<option value="${c.name}" ${c.name === link.category ? 'selected' : ''}>${getCategoryName(c.name)}</option>`
    ).join('');

    openModal('editLinkModal');
}

async function saveEditedLink() {
    const id = $('#editLinkId').value;
    const url = $('#editUrlInput').value.trim();
    const title = $('#editTitleInput').value.trim();
    const category = $('#editCategorySelect').value;

    if (!url || !title) {
        showToast(getText('toast_url_title_req'), 'error');
        return;
    }

    try {
        if (typeof api !== 'undefined' && api.isLoggedIn()) {
            await api.updateLink(id, { url, title, category });
            // Reload user data
            await loadUserData();
        } else {
            updateLink(id, { url, title, category });
            state.links = getLinks();
        }

        closeModal('editLinkModal');
        renderLinkList();
        showToast(getText('toast_link_updated'));
    } catch (err) {
        showToast(getText('toast_update_fail') + ': ' + err.message, 'error');
    }
}

async function deleteLinkWithAPI(linkId) {
    try {
        if (typeof api !== 'undefined' && api.isLoggedIn()) {
            await api.deleteLink(linkId);
            state.links = state.links.filter(l => String(l.id) !== String(linkId));
        } else {
            deleteLink(linkId);
            state.links = getLinks();
        }
        renderLinkList();
        showToast(getText('toast_link_deleted'));
    } catch (err) {
        showToast(getText('toast_delete_fail') + ': ' + err.message, 'error');
    }
}

function renderGroupsPage(container) {
    // Check if logged in
    if (typeof api === 'undefined' || !api.isLoggedIn()) {
        container.innerHTML = `
            <div class="p-md">
                <div class="empty-state">
                    <div class="empty-state-icon">
                        <span class="material-symbols-rounded">lock</span>
                    </div>
                    <h3 class="empty-state-title">${getText('login_required')}</h3>
                    <p style="color: var(--text-secondary); margin-bottom: var(--space-lg);">${getText('groups_login_hint')}</p>
                    <button class="btn btn-primary" onclick="openAuthModal('login')">
                        <span class="material-symbols-rounded">login</span>
                        ${getText('login_btn')}
                    </button>
                </div>
            </div>
        `;
        return;
    }

    const groups = state.groups || [];

    container.innerHTML = `
        <div class="p-md">
            <h2 style="font-size: 1.25rem; margin-bottom: var(--space-lg);">${getText('groups_title')}</h2>
            
            <div class="flex gap-md mb-md">
                <button class="btn btn-primary" id="createGroupBtn" style="flex: 1;">
                    <span class="material-symbols-rounded">add</span>
                    <span>${getText('groups_create')}</span>
                </button>
                <button class="btn btn-secondary" id="joinGroupBtn" style="flex: 1;">
                    <span class="material-symbols-rounded">group_add</span>
                    <span>${getText('groups_join')}</span>
                </button>
            </div>
            
            <div id="groupsList" class="flex flex-col gap-md">
                ${groups.length === 0 ? `
                    <div class="empty-state">
                        <div class="empty-state-icon">
                            <span class="material-symbols-rounded">group_off</span>
                        </div>
                        <h3 class="empty-state-title">${getText('groups_empty')}</h3>
                        <p style="color: var(--text-secondary);">${getText('groups_empty_desc')}</p>
                    </div>
                ` : groups.map(g => `
                    <div class="card group-card" data-group-id="${g.id}" style="cursor: pointer;">
                        <div class="flex items-center gap-md">
                            <div class="settings-item-icon purple">
                                <span class="material-symbols-rounded">group</span>
                            </div>
                            <div class="flex-col" style="flex: 1;">
                                <span style="font-weight: 600;">${sanitizeText(g.name)}</span>
                                <span style="font-size: 0.75rem; color: var(--text-tertiary);">
                                    ${g.member_count || 0} ${getText('group_members')} • ${g.link_count || 0} ${getText('group_links')}
                                </span>
                            </div>
                            <div class="flex items-center gap-sm">
                                <span class="chip" style="font-size: 0.7rem; padding: 0.25rem 0.5rem;">${g.invite_code}</span>
                                <span class="material-symbols-rounded" style="color: var(--text-tertiary);">chevron_right</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Event listeners
    $('#createGroupBtn')?.addEventListener('click', () => openModal('createGroupModal'));
    $('#joinGroupBtn')?.addEventListener('click', () => openModal('joinGroupModal'));

    // Group card clicks
    $$('.group-card').forEach(card => {
        card.addEventListener('click', () => openGroupDetail(card.dataset.groupId));
    });
}

function renderRemindersPage(container) {
    const dayKeys = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
    const schedule = JSON.parse(localStorage.getItem(CONFIG.storage.reminders) || '{}');
    const cats = getCategories();

    container.innerHTML = `
        <div class="p-md">
            <h2 style="font-size: 1.25rem; margin-bottom: var(--space-sm);">${getText('reminders_title')}</h2>
            <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: var(--space-lg);">${getText('reminders_intro')}</p>
            
            <!-- Test Notification -->
            <div class="card" style="margin-bottom: var(--space-lg); background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(139, 92, 246, 0.1));">
                <div class="flex items-center gap-md">
                    <div class="settings-item-icon" style="background: rgba(37, 99, 235, 0.2); color: var(--primary);">
                        <span class="material-symbols-rounded">notifications_active</span>
                    </div>
                    <div style="flex: 1;">
                        <h4 style="font-weight: 600; margin-bottom: var(--space-xs);">${getText('notification_test')}</h4>
                        <p style="font-size: 0.75rem; color: var(--text-secondary);">${getText('notification_test_desc')}</p>
                    </div>
                    <button class="btn btn-primary" id="testNotificationBtn" style="white-space: nowrap;">
                        <span class="material-symbols-rounded">send</span>
                        ${getText('test_btn')}
                    </button>
                </div>
            </div>
            
            <!-- Day Selection -->
            <div class="card" style="margin-bottom: var(--space-lg);">
                <p class="input-label" style="margin-bottom: var(--space-md);">${getText('day_week')}</p>
                <div class="flex gap-sm" style="flex-wrap: wrap;">
                    ${dayKeys.map(day => {
        const hasReminders = schedule[day]?.times?.length > 0;
        return `
                            <div class="chip ${hasReminders ? 'active' : ''}" data-day="${day}" style="flex: 1; min-width: 40px; justify-content: center; position: relative;">
                                ${getDayName(day, 's')}
                                ${hasReminders ? '<span style="position: absolute; top: -2px; right: -2px; width: 8px; height: 8px; background: var(--primary); border-radius: 50%;"></span>' : ''}
                            </div>
                        `;
    }).join('')}
                </div>
            </div>
            
            <!-- Selected Day Settings -->
            <div id="daySettings">
                <div class="empty-state" style="padding: var(--space-lg);">
                    <span class="material-symbols-rounded" style="font-size: 2rem; color: var(--text-tertiary);">touch_app</span>
                    <p style="color: var(--text-secondary); margin-top: var(--space-sm);">${getText('select_day_hint')}</p>
                </div>
            </div>
        </div>
    `;

    // Day selection
    $$('[data-day]').forEach(chip => {
        chip.addEventListener('click', () => {
            $$('[data-day]').forEach(c => c.classList.remove('selected'));
            chip.classList.add('selected');
            renderDaySettings(chip.dataset.day, schedule, cats);
        });
    });

    // Test notification
    $('#testNotificationBtn')?.addEventListener('click', async () => {
        const granted = await requestNotificationPermission();
        if (!granted) {
            showToast(getText('toast_permission_needed'), 'error');
            return;
        }
        sendTestNotification();
        showToast(getText('test_sent'));
    });
}

function renderDaySettings(day, schedule, cats) {
    const daySchedule = schedule[day] || { times: [] };
    const container = $('#daySettings');

    container.innerHTML = `
        <div class="card">
            <div class="flex items-center justify-between" style="margin-bottom: var(--space-md);">
                <h4 style="font-weight: 600;">${getDayName(day, 'f')} ${getText('reminders_for')}</h4>
                <button class="btn btn-ghost" id="addReminderBtn" style="font-size: 0.875rem;">
                    <span class="material-symbols-rounded" style="font-size: 1rem;">add</span>
                    ${getText('add_btn')}
                </button>
            </div>
            
            ${daySchedule.times.length === 0 ? `
                <p style="color: var(--text-tertiary); text-align: center; padding: var(--space-md);">
                    ${getText('no_reminders')}
                </p>
            ` : `
                <div class="flex flex-col gap-sm" id="remindersList">
                    ${daySchedule.times.map((t, i) => `
                        <div class="flex items-center gap-md" style="padding: var(--space-sm); background: var(--surface-elevated); border-radius: var(--radius-md);">
                            <span class="material-symbols-rounded" style="color: var(--primary);">schedule</span>
                            <span style="font-weight: 600; font-size: 1.125rem;">${t.time}</span>
                            <span class="chip" style="font-size: 0.75rem;">${getCategoryName(t.category)}</span>
                            <button class="btn btn-icon btn-ghost" data-delete="${i}" style="margin-left: auto; color: var(--error);">
                                <span class="material-symbols-rounded">delete</span>
                            </button>
                        </div>
                    `).join('')}
                </div>
            `}
            
            <!-- Add Reminder Form (hidden by default) -->
            <div id="addReminderForm" style="display: none; margin-top: var(--space-md); padding-top: var(--space-md); border-top: 1px solid var(--border);">
                <div class="flex gap-md" style="margin-bottom: var(--space-md);">
                    <div class="input-group" style="flex: 1;">
                        <label class="input-label">${getText('hour_label')}</label>
                        <input type="time" class="input" id="reminderTime" value="09:00">
                    </div>
                    <div class="input-group" style="flex: 1;">
                        <label class="input-label">${getText('category_label')}</label>
                        <select class="input" id="reminderCategory">
                            <option value="all">${getText('all_links')}</option>
                            ${cats.map(c => `<option value="${c.name}">${getCategoryName(c.name)}</option>`).join('')}
                        </select>
                    </div>
                </div>
                <button class="btn btn-primary w-full" id="saveReminderBtn">
                    <span class="material-symbols-rounded">check</span>
                    ${getText('common_save')}
                </button>
            </div>
        </div>
    `;

    // Add reminder button
    $('#addReminderBtn')?.addEventListener('click', () => {
        const form = $('#addReminderForm');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    });

    // Save reminder
    $('#saveReminderBtn')?.addEventListener('click', () => {
        const time = $('#reminderTime').value;
        const category = $('#reminderCategory').value;

        if (!time) {
            showToast(getText('select_time'), 'error');
            return;
        }

        // Update schedule
        const scheduleData = JSON.parse(localStorage.getItem(CONFIG.storage.reminders) || '{}');
        if (!scheduleData[day]) scheduleData[day] = { times: [] };
        scheduleData[day].times.push({ time, category });
        scheduleData[day].times.sort((a, b) => a.time.localeCompare(b.time));
        localStorage.setItem(CONFIG.storage.reminders, JSON.stringify(scheduleData));

        showToast(getText('reminder_added'));
        renderDaySettings(day, scheduleData, cats);

        // Update day chip indicator
        const chip = $(`[data-day="${day}"]`);
        if (chip && !chip.querySelector('span[style*="background: var(--primary)"]')) {
            chip.classList.add('active');
        }
    });

    // Delete reminders
    $$('[data-delete]').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = parseInt(btn.dataset.delete);
            const scheduleData = JSON.parse(localStorage.getItem(CONFIG.storage.reminders) || '{}');
            scheduleData[day].times.splice(index, 1);
            localStorage.setItem(CONFIG.storage.reminders, JSON.stringify(scheduleData));
            showToast(getText('reminder_deleted'));
            renderDaySettings(day, scheduleData, cats);
        });
    });
}

function sendTestNotification() {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
            type: 'TRIGGER_NOTIFICATION',
            title: 'Keeperlink Test 🔔',
            body: 'Bildirimler düzgün çalışıyor!',
            tag: 'test-notification'
        });
    } else {
        // Fallback to regular notification
        new Notification('Keeperlink Test 🔔', {
            body: 'Bildirimler düzgün çalışıyor!',
            icon: '/assets/icon-192.png'
        });
    }
}

// ========================================
// Statistics Dashboard
// ========================================
function renderStatsPage(container) {
    const links = getLinks();
    const folders = getFolders();
    const categories = getCategories();

    // Calculate stats
    const totalLinks = links.length;
    const totalFolders = folders.length;
    const totalCategories = categories.length;

    // Category distribution
    const categoryStats = {};
    links.forEach(link => {
        const cat = link.category || 'General';
        categoryStats[cat] = (categoryStats[cat] || 0) + 1;
    });

    // Weekly trend (last 7 days)
    const now = new Date();
    const weeklyData = [];
    const dayLabels = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const count = links.filter(l => l.createdAt?.startsWith(dateStr)).length;
        weeklyData.push(count);
        dayLabels.push(getDayName(date.toLocaleDateString('en', { weekday: 'short' }).toLowerCase().slice(0, 3), 's'));
    }
    const maxWeekly = Math.max(...weeklyData, 1);

    // Recent links (last 5)
    const recentLinks = links.slice(0, 5);

    // Build pie chart SVG
    const categoryColors = ['#2563eb', '#7c3aed', '#db2777', '#ea580c', '#16a34a', '#0891b2', '#dc2626', '#4b5563'];
    const categoryEntries = Object.entries(categoryStats).sort((a, b) => b[1] - a[1]).slice(0, 6);
    let pieAngle = 0;
    const pieSegments = categoryEntries.map(([cat, count], i) => {
        const percentage = totalLinks > 0 ? (count / totalLinks) * 100 : 0;
        const angle = (percentage / 100) * 360;
        const startAngle = pieAngle;
        pieAngle += angle;
        const endAngle = pieAngle;

        const startRad = (startAngle - 90) * Math.PI / 180;
        const endRad = (endAngle - 90) * Math.PI / 180;
        const x1 = 50 + 40 * Math.cos(startRad);
        const y1 = 50 + 40 * Math.sin(startRad);
        const x2 = 50 + 40 * Math.cos(endRad);
        const y2 = 50 + 40 * Math.sin(endRad);
        const largeArc = angle > 180 ? 1 : 0;

        return {
            path: `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`,
            color: categoryColors[i % categoryColors.length],
            cat,
            count,
            percentage: percentage.toFixed(1)
        };
    });

    container.innerHTML = `
        <div class="p-md">
            <h1 style="font-size: 1.5rem; font-weight: 700; margin-bottom: var(--space-lg);">📊 ${getText('stats_title')}</h1>
            
            <!-- Summary Cards -->
            <div class="stats-summary">
                <div class="stat-card">
                    <span class="stat-icon" style="background: var(--primary-100); color: var(--primary);">
                        <span class="material-symbols-rounded">link</span>
                    </span>
                    <div class="stat-value">${totalLinks}</div>
                    <div class="stat-label">${getText('stat_total_links')}</div>
                </div>
                <div class="stat-card">
                    <span class="stat-icon" style="background: rgba(124, 58, 237, 0.1); color: #7c3aed;">
                        <span class="material-symbols-rounded">folder</span>
                    </span>
                    <div class="stat-value">${totalFolders}</div>
                    <div class="stat-label">${getText('stat_folders')}</div>
                </div>
                <div class="stat-card">
                    <span class="stat-icon" style="background: rgba(16, 185, 129, 0.1); color: #10b981;">
                        <span class="material-symbols-rounded">category</span>
                    </span>
                    <div class="stat-value">${totalCategories}</div>
                    <div class="stat-label">${getText('stat_categories')}</div>
                </div>
            </div>
            
            <!-- Charts Row -->
            <div class="stats-charts">
                <!-- Pie Chart -->
                <div class="chart-card">
                    <h3 class="chart-title">${getText('stat_dist')}</h3>
                    <div class="pie-chart-container">
                        <svg viewBox="0 0 100 100" class="pie-chart">
                            ${pieSegments.map(s =>
        `<path d="${s.path}" fill="${s.color}" class="pie-segment">
                                    <title>${s.cat}: ${s.count} (${s.percentage}%)</title>
                                </path>`
    ).join('')}
                            ${totalLinks === 0 ? '<circle cx="50" cy="50" r="40" fill="var(--border)" />' : ''}
                        </svg>
                    </div>
                    <div class="pie-legend">
                        ${pieSegments.map(s => `
                            <div class="legend-item">
                                <span class="legend-color" style="background: ${s.color};"></span>
                                <span class="legend-label">${s.cat}</span>
                                <span class="legend-value">${s.count}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Weekly Trend -->
                <div class="chart-card">
                    <h3 class="chart-title">${getText('stat_weekly')}</h3>
                    <div class="bar-chart">
                        ${weeklyData.map((count, i) => `
                            <div class="bar-item">
                                <div class="bar" style="height: ${(count / maxWeekly) * 100}%;">
                                    <span class="bar-value">${count}</span>
                                </div>
                                <span class="bar-label">${dayLabels[i]}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
            
            <!-- Recent Links -->
            <div class="chart-card" style="margin-top: var(--space-md);">
                <h3 class="chart-title">${getText('stat_recent')}</h3>
                <div class="recent-links-list">
                    ${recentLinks.length === 0 ? `<p style="color: var(--text-tertiary);">${getText('stat_no_recent')}</p>` : ''}
                    ${recentLinks.map(link => `
                        <div class="recent-link-item">
                            <span class="material-symbols-rounded" style="color: var(--text-tertiary);">link</span>
                            <div style="flex: 1; min-width: 0;">
                                <div style="font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                                    ${link.title}
                                </div>
                                <div style="font-size: 0.75rem; color: var(--text-tertiary);">
                                    ${formatTimeAgo(link.createdAt)}
                                </div>
                            </div>
                            <span class="chip" style="font-size: 0.6875rem;">${getCategoryName(link.category)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <button class="btn btn-secondary w-full" style="margin-top: var(--space-lg);" onclick="renderSettingsPage(document.getElementById('mainContent'))">
                <span class="material-symbols-rounded">arrow_back</span>
                <span>${getText('common_back')}</span>
            </button>
        </div>
    `;
}

function renderSettingsPage(container) {
    const isDark = document.documentElement.classList.contains('dark');
    const lang = getLanguage();
    const user = typeof api !== 'undefined' && api.isLoggedIn() ? api.getUser() : null;

    const profileHTML = user ? `
        <!-- Profile (Logged In) -->
        <div class="card" style="margin-bottom: var(--space-lg);">
            <div class="flex items-center gap-md">
                <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || 'U')}&background=2563eb&color=fff" 
                     alt="User" style="width: 56px; height: 56px; border-radius: 50%;">
                <div style="flex: 1;">
                    <h3 style="font-weight: 600;">${user.name || user.email.split('@')[0]}</h3>
                    <p style="font-size: 0.875rem; color: var(--text-secondary);">${user.email}</p>
                </div>
                <button class="btn btn-secondary" id="logoutBtn" style="height: 2.25rem; font-size: 0.8125rem;">
                    <span class="material-symbols-rounded" style="font-size: 1rem;">logout</span>
                    ${getText('logout')}
                </button>
            </div>
        </div>
    ` : `
        <!-- Profile (Not Logged In) -->
        <div class="card" style="margin-bottom: var(--space-lg);">
            <div class="flex items-center gap-md">
                <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--surface-elevated); display: flex; align-items: center; justify-content: center;">
                    <span class="material-symbols-rounded" style="font-size: 1.5rem; color: var(--text-tertiary);">person</span>
                </div>
                <div style="flex: 1;">
                    <h3 style="font-weight: 600;">${getText('login_title')}</h3>
                    <p style="font-size: 0.875rem; color: var(--text-secondary);">${getText('login_subtitle')}</p>
                </div>
                <button class="btn btn-primary" id="loginBtn" style="height: 2.25rem; font-size: 0.8125rem;">
                    <span class="material-symbols-rounded" style="font-size: 1rem;">login</span>
                    ${getText('login_title')}
                </button>
            </div>
        </div>
    `;

    container.innerHTML = `
        <div class="p-md">
            ${profileHTML}
            
            <!-- AI Group -->
            <div class="settings-group">
                <h4 class="settings-group-title" data-i18n="group_ai">${getText('group_ai')}</h4>
                <div class="settings-list">
                    <div class="settings-item">
                        <div class="settings-item-icon blue"><span class="material-symbols-rounded">auto_awesome</span></div>
                        <div class="settings-item-content">
                            <div class="settings-item-title" data-i18n="setting_auto_cat">${getText('setting_auto_cat')}</div>
                            <div class="settings-item-desc" data-i18n="setting_auto_cat_desc">${getText('setting_auto_cat_desc')}</div>
                        </div>
                        <div class="toggle active" id="autoCatToggle"><div class="toggle-knob"></div></div>
                    </div>
                    <div class="settings-item" onclick="renderStatsPage(document.getElementById('mainContent'))">
                        <div class="settings-item-icon" style="background: rgba(245, 158, 11, 0.1); color: #f59e0b;"><span class="material-symbols-rounded">bar_chart</span></div>
                        <div class="settings-item-content">
                            <div class="settings-item-title">${getText('stats_title')}</div>
                            <div class="settings-item-desc">${getText('group_ai')}</div>
                        </div>
                        <span class="material-symbols-rounded" style="color: var(--text-tertiary);">chevron_right</span>
                    </div>
                </div>
            </div>
            
            <!-- General Group -->
            <div class="settings-group">
                <h4 class="settings-group-title" data-i18n="group_general">${getText('group_general')}</h4>
                <div class="settings-list">
                    <div class="settings-item" id="langSetting">
                        <div class="settings-item-icon green"><span class="material-symbols-rounded">language</span></div>
                        <div class="settings-item-content">
                            <div class="settings-item-title" data-i18n="setting_lang">${getText('setting_lang')}</div>
                        </div>
                        <select id="langSelect" style="background: transparent; border: none; color: var(--text-tertiary); text-align: right;">
                            <option value="tr" ${lang === 'tr' ? 'selected' : ''}>Türkçe</option>
                            <option value="en" ${lang === 'en' ? 'selected' : ''}>English</option>
                            <option value="de" ${lang === 'de' ? 'selected' : ''}>Deutsch</option>
                            <option value="fr" ${lang === 'fr' ? 'selected' : ''}>Français</option>
                        </select>
                    </div>
                    <div class="settings-item" id="themeSetting">
                        <div class="settings-item-icon purple"><span class="material-symbols-rounded">dark_mode</span></div>
                        <div class="settings-item-content">
                            <div class="settings-item-title" data-i18n="setting_theme">${getText('setting_theme')}</div>
                        </div>
                        <span class="settings-item-value">${isDark ? getText('theme_dark') : getText('theme_light')}</span>
                    </div>
                    
                    <!-- Accent Color Picker -->
                    <div class="settings-item">
                        <div class="settings-item-icon" style="background: rgba(37, 99, 235, 0.1); color: var(--primary);"><span class="material-symbols-rounded">palette</span></div>
                        <div class="settings-item-content">
                            <div class="settings-item-title">${getText('theme_color')}</div>
                            <div class="accent-color-picker" id="accentColorPicker">
                                <div class="accent-color-option ${getAccentColor() === '#2563eb' ? 'active' : ''}" data-color="#2563eb" style="background: #2563eb;" title="Mavi"></div>
                                <div class="accent-color-option ${getAccentColor() === '#7c3aed' ? 'active' : ''}" data-color="#7c3aed" style="background: #7c3aed;" title="Mor"></div>
                                <div class="accent-color-option ${getAccentColor() === '#db2777' ? 'active' : ''}" data-color="#db2777" style="background: #db2777;" title="Pembe"></div>
                                <div class="accent-color-option ${getAccentColor() === '#ea580c' ? 'active' : ''}" data-color="#ea580c" style="background: #ea580c;" title="Turuncu"></div>
                                <div class="accent-color-option ${getAccentColor() === '#16a34a' ? 'active' : ''}" data-color="#16a34a" style="background: #16a34a;" title="Yeşil"></div>
                                <div class="accent-color-option ${getAccentColor() === '#0891b2' ? 'active' : ''}" data-color="#0891b2" style="background: #0891b2;" title="Cyan"></div>
                                <div class="accent-color-option ${getAccentColor() === '#dc2626' ? 'active' : ''}" data-color="#dc2626" style="background: #dc2626;" title="Kırmızı"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="settings-item" id="importSetting">
                        <div class="settings-item-icon orange"><span class="material-symbols-rounded">upload</span></div>
                        <div class="settings-item-content">
                            <div class="settings-item-title" data-i18n="setting_import">${getText('setting_import')}</div>
                            <div class="settings-item-desc" data-i18n="setting_import_desc">${getText('setting_import_desc')}</div>
                        </div>
                        <span class="material-symbols-rounded" style="color: var(--text-tertiary);">chevron_right</span>
                    </div>
                    <div class="settings-item" id="exportSetting">
                        <div class="settings-item-icon" style="background: rgba(16, 185, 129, 0.1); color: #10b981;"><span class="material-symbols-rounded">download</span></div>
                        <div class="settings-item-content">
                            <div class="settings-item-title" data-i18n="setting_export">${getText('setting_export')}</div>
                            <div class="settings-item-desc">JSON</div>
                        </div>
                        <span class="material-symbols-rounded" style="color: var(--text-tertiary);">chevron_right</span>
                    </div>
                </div>
            </div>
            
            <!-- Support -->
            <div class="settings-group">
                <h4 class="settings-group-title" data-i18n="group_support">${getText('group_support')}</h4>
                <div class="settings-list">
                    <div class="settings-item">
                        <div class="settings-item-icon" style="background: rgba(6, 182, 212, 0.1); color: #06b6d4;"><span class="material-symbols-rounded">help</span></div>
                        <div class="settings-item-content">
                            <div class="settings-item-title" data-i18n="setting_help">${getText('setting_help')}</div>
                        </div>
                        <span class="material-symbols-rounded" style="color: var(--text-tertiary);">chevron_right</span>
                    </div>
                </div>
            </div>
            
            <p style="text-align: center; font-size: 0.75rem; color: var(--text-tertiary); margin-top: var(--space-xl);">
                Keeperlink v3.0.0
            </p>
        </div>
    `;

    // Events
    $('#themeSetting')?.addEventListener('click', () => {
        toggleTheme();
        renderSettingsPage(container);
    });

    $('#langSelect')?.addEventListener('change', (e) => {
        setLanguage(e.target.value);
        // setLanguage içinde zaten renderPage çağrılıyor, ekstra çağrıya gerek yok
    });

    $('#importSetting')?.addEventListener('click', () => openModal('importModal'));

    $('#exportSetting')?.addEventListener('click', () => {
        exportLinks();
    });

    // Accent Color Picker
    $('#accentColorPicker')?.addEventListener('click', (e) => {
        const option = e.target.closest('.accent-color-option');
        if (option) {
            $$('.accent-color-option').forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            setAccentColor(option.dataset.color);
        }
    });

    $('#autoCatToggle')?.addEventListener('click', function () {
        this.classList.toggle('active');
    });

    // Auth buttons
    $('#loginBtn')?.addEventListener('click', () => openAuthModal('login'));
    $('#logoutBtn')?.addEventListener('click', () => {
        handleLogout();
        renderSettingsPage(container);
    });
}

// ========================================
// Chat Bot
// ========================================
function setupChat() {
    const container = $('#chatMessages');
    container.innerHTML = `
        <div class="chat-message bot">
            <div class="chat-message-avatar"><span class="material-symbols-rounded">smart_toy</span></div>
            <div class="chat-message-bubble">${getText('chat_welcome')}</div>
        </div>
    `;
}

function addChatMessage(text, isUser = false) {
    const container = $('#chatMessages');
    const div = document.createElement('div');
    div.className = `chat-message ${isUser ? 'user' : 'bot'}`;
    div.innerHTML = `
        <div class="chat-message-avatar">
            <span class="material-symbols-rounded">${isUser ? 'person' : 'smart_toy'}</span>
        </div>
        <div class="chat-message-bubble">${text}</div>
    `;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

async function processChatCommand(text) {
    const links = getLinks();
    const lower = text.toLowerCase().trim();
    const categories = getCategories();

    // ========================================
    // LOCAL COMMANDS (Instant Response)
    // ========================================

    // Command: sayı / count - Category statistics
    if (lower === 'sayı' || lower === 'count' || lower === 'istatistik') {
        const counts = {};
        links.forEach(l => counts[l.category] = (counts[l.category] || 0) + 1);
        if (Object.keys(counts).length === 0) return 'Henüz kayıtlı link yok.';
        const result = Object.entries(counts)
            .sort((a, b) => b[1] - a[1])
            .map(([cat, count]) => `• <b>${getCategoryName(cat)}</b>: ${count}`)
            .join('<br>');
        return `📊 <b>Kategori İstatistikleri</b> (${links.length} link)<br><br>${result}`;
    }

    // Command: link - List all links
    if (lower === 'link' || lower === 'linkler' || lower === 'tümü') {
        if (links.length === 0) return 'Henüz kayıtlı link yok.';
        const list = links.slice(0, 10).map(l =>
            `• <a href="${l.url}" target="_blank">${l.title}</a> <small>(${getCategoryName(l.category)})</small>`
        ).join('<br>');
        return `🔗 <b>Son ${Math.min(links.length, 10)} Link:</b><br><br>${list}${links.length > 10 ? `<br><br><small>+${links.length - 10} daha...</small>` : ''}`;
    }

    // Command: öner / suggest - Random link suggestion
    if (lower.includes('öner') || lower.includes('suggest') || lower.includes('rastgele')) {
        if (links.length === 0) return 'Henüz kayıtlı link yok!';
        const random = links[Math.floor(Math.random() * links.length)];
        return `💡 <b>Öneri:</b><br><a href="${random.url}" target="_blank">${random.title}</a><br><small>${getCategoryName(random.category)}</small>`;
    }

    // Command: ara [query] - Search links
    if (lower.startsWith('ara ') || lower.startsWith('search ') || lower.startsWith('bul ')) {
        const query = lower.replace(/^(ara |search |bul )/, '');
        const results = links.filter(l =>
            l.title.toLowerCase().includes(query) ||
            l.url.toLowerCase().includes(query) ||
            l.category.toLowerCase().includes(query)
        );
        if (results.length === 0) return `"${query}" için sonuç bulunamadı.`;
        const list = results.slice(0, 5).map(l =>
            `• <a href="${l.url}" target="_blank">${l.title}</a>`
        ).join('<br>');
        return `🔍 <b>${results.length} sonuç:</b><br><br>${list}`;
    }

    // Command: [category name] - List links in category
    const matchedCat = categories.find(c =>
        c.name.toLowerCase() === lower ||
        getCategoryName(c.name).toLowerCase() === lower
    );
    if (matchedCat) {
        const catLinks = links.filter(l => l.category.toLowerCase() === matchedCat.name.toLowerCase());
        if (catLinks.length === 0) return `<b>${getCategoryName(matchedCat.name)}</b> kategorisinde link yok.`;
        const list = catLinks.slice(0, 8).map(l =>
            `• <a href="${l.url}" target="_blank">${l.title}</a>`
        ).join('<br>');
        return `📁 <b>${getCategoryName(matchedCat.name)}</b> (${catLinks.length} link):<br><br>${list}`;
    }

    // Command: yardım / help
    if (lower === 'yardım' || lower === 'help' || lower === '?') {
        return `🤖 <b>KeeperBot Komutları:</b><br><br>
        🔹 <b>sayı</b> - Kategori istatistikleri<br>
        🔹 <b>link</b> - Tüm linkleri listele<br>
        🔹 <b>öner</b> - Rastgele link öner<br>
        🔹 <b>ara [kelime]</b> - Link ara<br>
        🔹 <b>[kategori]</b> - O kategorideki linkler<br><br>
        <small>Veya herhangi bir soru sor, AI yanıtlayacak! 🧠</small>`;
    }

    // ========================================
    // GEMINI AI FALLBACK (Complex Queries)
    // ========================================
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot typing';
    typingDiv.innerHTML = `
        <div class="chat-message-avatar">
            <span class="material-symbols-rounded">smart_toy</span>
        </div>
        <div class="chat-message-bubble">
            <span class="typing-dots">●●●</span>
        </div>
    `;
    $('#chatMessages').appendChild(typingDiv);
    $('#chatMessages').scrollTop = $('#chatMessages').scrollHeight;

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: text,
                links: links.slice(0, 20).map(l => ({ title: l.title, category: l.category, url: l.url }))
            })
        });

        const data = await response.json();
        typingDiv.remove();
        return data.reply || 'Yanıt alınamadı.';

    } catch (error) {
        console.error('Chat Error:', error);
        typingDiv.remove();
        return 'Bağlantı hatası. Lütfen tekrar deneyin. 🤖';
    }
}

// ========================================
// Event Listeners & Initialization
// ========================================
function init() {
    initTheme();
    applyAccentColor(getAccentColor());
    applyLanguage();
    state.links = getLinks();
    state.categories = getCategories();
    state.folders = getFolders();
    state.currentFolderId = null;

    // Hide loader
    setTimeout(() => {
        $('#initialLoader')?.classList.add('hide');
    }, 500);

    // Render initial page
    renderPage('home');
    setupChat();
    // Render initial page
    renderPage('home');
    setupChat();
    setupFolderModalEvents();
    setupReminderUIEvents();
    initReminderSystem();

    // Navigation
    $$('.nav-item').forEach(item => {
        item.addEventListener('click', () => renderPage(item.dataset.page));
    });

    // FAB - Add Link
    $('#fabBtn')?.addEventListener('click', () => {
        populateCategorySelect();
        openModal('addLinkModal');
        checkClipboard();
    });

    // Close Add Modal
    $('#closeAddModal')?.addEventListener('click', () => closeModal('addLinkModal'));
    $('#modalBackdrop')?.addEventListener('click', closeAllModals);

    // Save Link
    $('#saveLinkBtn')?.addEventListener('click', saveNewLink);

    // URL Input - AI Detection
    $('#urlInput')?.addEventListener('input', debounce(handleUrlInput, 500));

    // Reminder Toggle - Moved to setupReminderUIEvents to avoid conflict

    // Chat
    $('#chatFab')?.addEventListener('click', () => $('#chatContainer').classList.add('active'));
    $('#closeChatBtn')?.addEventListener('click', () => $('#chatContainer').classList.remove('active'));
    $('#chatForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = $('#chatInput');
        const text = input.value.trim();
        if (!text) return;
        addChatMessage(text, true);
        input.value = '';
        setTimeout(() => addChatMessage(processChatCommand(text)), 500);
    });

    // Import
    $('#closeImportModal')?.addEventListener('click', () => closeModal('importModal'));
    $('#importDropZone')?.addEventListener('click', () => $('#importFileInput').click());
    $('#importFileInput')?.addEventListener('change', handleImportFile);

    // Menu button
    $('#menuBtn')?.addEventListener('click', () => {
        populateCategoryDrawer();
        openModal('categoryDrawer');
    });
    $('#closeCategoryDrawer')?.addEventListener('click', () => closeModal('categoryDrawer'));

    // New category in drawer
    $('#addCategoryForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = $('#newCategoryInput');
        const name = input.value.trim();
        if (name && saveCategory(name)) {
            input.value = '';
            populateCategoryDrawer();
            showToast(getText('toast_cat_added'));
        }
    });
}

function debounce(fn, delay) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}



function populateCategorySelect() {
    const select = $('#categorySelect');
    if (!select) return;

    // --------------------------------------------------------------------------
    // GOOGLE'S 25 CATEGORY STANDARD - PURE SYSTEM CATEGORIES ONLY
    // No localStorage pollution - all categories are predefined
    // --------------------------------------------------------------------------
    const SYSTEM_CATEGORIES = [
        'General', 'Technology', 'Sports', 'Shopping', 'News',
        'Video', 'Social', 'Education', 'Finance', 'AI', 'Games',
        'Health', 'Entertainment', 'Music', 'Travel', 'Food & Drink',
        'Business', 'Communication', 'Tools', 'Photography', 'Design',
        'Science', 'Real Estate', 'Weather', 'Books', 'Government'
    ];

    // Build options directly from system categories
    const options = SYSTEM_CATEGORIES.map(cat => ({
        value: cat,
        label: getCategoryName(cat)
    }));

    select.innerHTML = options.map(o =>
        `<option value="${o.value}">${o.label}</option>`
    ).join('');
}


function populateCategoryDrawer() {
    const container = $('#categoryDrawerContent');
    if (!container) return;

    // Header for Categories
    let html = `
    <div style="margin-bottom: var(--space-sm); padding-top: var(--space-xs);">
        <h3 style="font-size: 1rem; color: var(--text-secondary); margin-bottom: var(--space-sm);">Kategoriler</h3>
    </div>
    `;

    const cats = getCategories();
    const getCount = (name) => {
        const all = getLinks();
        return all.filter(l => l.category === name).length;
    };

    html += cats.map(c => `
        <div class="settings-item" style="border-bottom: 1px solid var(--border-light); padding: var(--space-sm) 0;">
            <div class="flex items-center gap-sm" style="flex: 1;">
                 <span style="font-weight: 500;">${getCategoryName(c.name)}</span>
                 <span class="chip" style="font-size: 0.70rem; padding: 2px 8px; background: var(--bg-tertiary);">${getCount(c.name)}</span>
            </div>
            
            <div class="flex gap-sm">
                <button class="btn btn-icon btn-ghost share-cat-btn" data-cat="${c.name}" title="Grup Olarak Paylaş">
                    <span class="material-symbols-rounded" style="color: var(--primary);">share</span>
                </button>
                
                ${c.type === 'custom' ? `<button class="btn btn-icon btn-ghost delete-cat-btn" data-id="${c.id}">
                    <span class="material-symbols-rounded" style="color: var(--error);">delete</span>
                </button>` : ''}
            </div>
        </div>
    `).join('');

    container.innerHTML = html;

    $$('.delete-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            deleteCategory(btn.dataset.id);
            populateCategoryDrawer();
        });
    });

    $$('.share-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            shareCategoryAsGroup(btn.dataset.cat);
        });
    });
}

// Share Logic Helper
async function shareCategoryAsGroup(catName) {
    if (typeof api !== 'undefined' && !api.isLoggedIn()) {
        showToast(getText('groups_login_hint'), 'info');
        openAuthModal('register');
        return;
    }

    const links = getLinks().filter(l => l.category === catName);
    if (links.length === 0) {
        showToast('Bu kategoride link yok', 'error');
        return;
    }

    const catDisplayName = getCategoryName(catName);
    if (!confirm(`"${catDisplayName}" kategorisi (${links.length} link) paylaşılabilir gruba dönüştürülsün mü?`)) return;

    try {
        showToast('Grup oluşturuluyor...', 'info');
        const groupName = `${catDisplayName} Koleksiyonu`;
        const group = await api.createGroup(groupName);

        let successCount = 0;
        for (const link of links) {
            try {
                await api.shareLink(group.id, link.id);
                successCount++;
            } catch (e) { }
        }

        showToast(`Grup hazır!`, 'success');
        closeModal('categoryDrawer');
        renderPage('groups');
        setTimeout(() => openGroupDetail(group.id), 500);
    } catch (err) {
        showToast('Hata: ' + err.message, 'error');
    }
}

async function checkClipboard() {
    try {
        const text = await navigator.clipboard.readText();
        if (text && (text.startsWith('http://') || text.startsWith('https://'))) {
            $('#clipboardPreview').textContent = extractDomain(text);
            $('#clipboardSuggestion').style.display = 'block';
            $('#clipboardSuggestion').onclick = () => {
                $('#urlInput').value = text;
                handleUrlInput();
                $('#clipboardSuggestion').style.display = 'none';
            };
        }
    } catch { }
}

function handleUrlInput() {
    let url = $('#urlInput').value.trim();
    const status = $('#aiCategoryStatus');
    const icon = $('#aiCategoryIcon');
    const previewCard = $('#linkPreviewCard');
    const previewLoading = $('#previewLoading');

    if (!url) {
        status.textContent = getText('add_ai_waiting');
        icon.textContent = 'auto_awesome';
        previewCard.style.display = 'none';

        // UX: Clear title if URL is cleared (user feedback)
        $('#titleInput').value = '';
        return;
    }

    // Auto-add https:// if no protocol specified
    if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
        $('#urlInput').value = url; // Update the input field too
    }

    // AI Category detection
    status.textContent = getText('add_ai_analyzing');
    icon.textContent = 'sync';
    icon.style.animation = 'spin 1s linear infinite';

    // STEP 1: Try LOCAL detection first (instant!)
    const localCategory = detectCategoryLocal(url, $('#titleInput').value);

    if (localCategory) {
        // Found instantly - no API needed!
        icon.style.animation = '';
        status.innerHTML = `<span style="color: var(--success); font-weight: 500;">⚡ ${localCategory}</span>`;
        icon.textContent = 'bolt';

        const select = $('#categorySelect');
        let option = [...select.options].find(o => o.value.toLowerCase() === localCategory.toLowerCase());

        if (!option) {
            saveCategory(localCategory);
            populateCategorySelect();
            select.value = localCategory;
        } else {
            select.value = option.value;
        }

        // Still fetch preview for title/image
        fetchLinkPreview(url);
        return;
    }

    // STEP 2: Fallback to API for unknown domains
    setTimeout(async () => {
        status.innerHTML = '<span style="color: var(--text-tertiary); font-size: 0.75rem;">KeeperBot düşünüyor...</span>';

        try {
            const response = await fetch(`/api/analyze?url=${encodeURIComponent(url)}`);
            const data = await response.json();

            icon.style.animation = '';

            if (data.category) {
                const detected = data.category;
                const subCat = data.sub_category;

                status.innerHTML = `<span style="color: var(--success); font-weight: 500;">✨ ${detected} ${subCat ? `(${subCat})` : ''}</span>`;
                icon.textContent = 'auto_awesome';

                const select = $('#categorySelect');
                let option = [...select.options].find(o => o.value.toLowerCase() === detected.toLowerCase());

                if (!option) {
                    saveCategory(detected);
                    populateCategorySelect();
                    select.value = detected;
                } else {
                    select.value = option.value;
                }

                const titleInput = $('#titleInput');
                let currentTitle = titleInput.value;

                if (subCat && subCat.toLowerCase() !== detected.toLowerCase()) {
                    currentTitle = currentTitle.replace(/^\[.*?\]\s*/, '');
                    titleInput.value = `[${subCat}] ${currentTitle}`;
                }

            } else {
                status.textContent = 'Kategori önerilemedi';
                icon.textContent = 'help';
            }
        } catch (e) {
            console.error('AI Error:', e);
            status.textContent = '';
            icon.textContent = 'category';
            icon.style.animation = '';
        }
    }, 300);

    // Link Preview
    fetchLinkPreview(url);
}

// Fetch and display link preview
async function fetchLinkPreview(url) {
    const previewCard = $('#linkPreviewCard');
    const previewLoading = $('#previewLoading');
    const previewImage = $('#previewImage');
    const previewTitle = $('#previewTitle');
    const previewDesc = $('#previewDesc');
    const previewFavicon = $('#previewFavicon');
    const previewSiteName = $('#previewSiteName');

    // Validate URL
    try {
        new URL(url);
    } catch {
        previewCard.style.display = 'none';
        return;
    }

    // Show card with loading
    previewCard.style.display = 'block';
    previewLoading.classList.add('active');
    previewTitle.textContent = 'Loading...';
    previewDesc.textContent = '';
    previewSiteName.textContent = new URL(url).hostname;
    previewImage.innerHTML = '<span class="material-symbols-rounded">image</span>';

    try {
        const response = await fetch(`/api/preview?url=${encodeURIComponent(url)}`);
        const data = await response.json();

        previewLoading.classList.remove('active');

        // Update preview card
        previewTitle.textContent = data.title || new URL(url).hostname;
        previewDesc.textContent = data.description || '';
        previewSiteName.textContent = data.siteName || new URL(url).hostname;

        // Favicon
        if (data.favicon) {
            previewFavicon.src = data.favicon;
            previewFavicon.style.display = 'inline';
            previewFavicon.onerror = () => { previewFavicon.style.display = 'none'; };
        } else {
            previewFavicon.style.display = 'none';
        }

        // Thumbnail/Image
        if (data.image) {
            previewImage.innerHTML = `<img src="${data.image}" alt="" onerror="this.parentElement.innerHTML='<span class=\\'material-symbols-rounded\\'>image</span>'">`;
        }

        // Auto-fill title if empty
        if (!$('#titleInput').value && data.title) {
            $('#titleInput').value = data.title;
        }

    } catch (error) {
        console.error('Preview error:', error);
        previewLoading.classList.remove('active');
        previewTitle.textContent = new URL(url).hostname;
        previewDesc.textContent = '';
    }
}

function saveNewLink() {
    const url = $('#urlInput').value.trim();
    const title = $('#titleInput').value.trim();
    const category = $('#categorySelect').value;
    const hasReminder = $('#reminderToggle').classList.contains('active');

    let reminderData = null;
    if (hasReminder) {
        const date = $('#reminderDate').value;
        const time = $('#reminderTime').value;
        const repeat = $('#reminderRepeat').value;

        if (!date || !time) {
            showToast(getText('select_time'), 'error'); // Reuse existing translation or add new
            return;
        }
        reminderData = { date, time, repeat };
    }

    if (!url) {
        showToast(getText('toast_url_req'), 'error');
        return;
    }

    if (!sanitizeUrl(url)) {
        showToast(getText('toast_url_invalid'), 'error');
        return;
    }

    addLink(url, title, category, reminderData);
    closeModal('addLinkModal');

    // Reset form
    $('#urlInput').value = '';
    $('#titleInput').value = '';
    $('#aiCategoryStatus').textContent = getText('add_ai_waiting');
    $('#reminderToggle').classList.remove('active');
    $('#reminderDetails').style.display = 'none';
    $('#reminderDate').value = '';
    $('#reminderTime').value = '';
    $('#reminderRepeat').value = 'none';

    renderPage('home');
    showToast(getText('toast_link_saved'));
}


function handleImportFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            let links = [];

            if (Array.isArray(data)) {
                links = data;
            } else if (data.saved_media) {
                links = data.saved_media.map(item => ({
                    url: item.href || item.url,
                    title: item.title || 'Instagram',
                    category: 'Instagram'
                }));
            }

            if (links.length > 0) {
                $('#importCount').textContent = links.length;
                $('#importPreview').style.display = 'block';
                $('#importPreviewList').innerHTML = links.slice(0, 5).map(l =>
                    `<div style="font-size: 0.75rem; padding: 4px 0; border-bottom: 1px solid var(--border-light);">${l.title || l.url}</div>`
                ).join('');
                $('#confirmImportBtn').disabled = false;

                $('#confirmImportBtn').onclick = () => {
                    links.forEach(l => addLink(l.url, l.title, l.category || 'Imported'));
                    closeModal('importModal');
                    renderPage('home');
                    showToast(`${links.length} ${getText('toast_import_success')}`);
                };
            }
        } catch {
            showToast(getText('toast_file_error'), 'error');
        }
    };
    reader.readAsText(file);
}

function exportLinks() {
    const links = getLinks();
    if (links.length === 0) {
        showToast(getText('toast_no_export'), 'error');
        return;
    }

    const exportData = {
        version: '3.0',
        exportedAt: new Date().toISOString(),
        totalLinks: links.length,
        links: links.map(l => ({
            url: l.url,
            title: l.title,
            category: l.category,
            createdAt: l.createdAt
        }))
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `keeperlink_export_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast(`${links.length} ${getText('toast_export_success')}`);
}

// ========================================
// PWA Support
// ========================================
let deferredPrompt = null;

async function initPWA() {
    if ('serviceWorker' in navigator) {
        try {
            const registration = await navigator.serviceWorker.register('/sw.js');
            console.log('SW registered:', registration.scope);
            registration.addEventListener('updatefound', () => {
                const newWorker = registration.installing;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        showToast(getText('toast_update'));
                    }
                });
            });
        } catch (e) {
            console.error('SW registration failed:', e);
        }
    }

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showInstallBanner();
    });

    window.addEventListener('appinstalled', () => {
        deferredPrompt = null;
        showToast(getText('toast_installed'));
    });
}

function showInstallBanner() {
    if (localStorage.getItem('pwa_install_dismissed')) return;
    const banner = document.createElement('div');
    banner.id = 'installBanner';
    banner.style.cssText = 'position:fixed;bottom:calc(5rem + env(safe-area-inset-bottom) + 1rem);left:50%;transform:translateX(-50%);width:calc(100% - 2rem);max-width:400px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-xl);padding:var(--space-md);box-shadow:var(--shadow-lg);z-index:100;display:flex;align-items:center;gap:var(--space-md);';
    banner.innerHTML = `<div style="flex-shrink:0;width:40px;height:40px;background:linear-gradient(135deg,var(--primary),var(--primary-dark));border-radius:var(--radius-lg);display:flex;align-items:center;justify-content:center;color:white;"><span class="material-symbols-rounded">download</span></div><div style="flex:1;"><div style="font-weight:600;font-size:0.875rem;">${getText('list_title')}</div><div style="font-size:0.75rem;color:var(--text-tertiary);">${getText('pwa_install_desc')}</div></div><button id="installBtn" class="btn btn-primary" style="height:2.25rem;font-size:0.8125rem;">${getText('pwa_install_btn')}</button><button id="dismissInstallBtn" class="btn btn-icon btn-ghost" style="width:2rem;height:2rem;"><span class="material-symbols-rounded" style="font-size:1rem;">close</span></button>`;
    document.body.appendChild(banner);
    $('#installBtn').addEventListener('click', installApp);
    $('#dismissInstallBtn').addEventListener('click', () => { banner.remove(); localStorage.setItem('pwa_install_dismissed', 'true'); });
}

async function installApp() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    $('#installBanner')?.remove();
}

async function requestNotificationPermission() {
    if (!('Notification' in window)) return false;
    if (Notification.permission === 'granted') return true;
    if (Notification.permission !== 'denied') {
        return (await Notification.requestPermission()) === 'granted';
    }
    return false;
}

function scheduleNotification(title, body) {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then(reg => reg.active.postMessage({ type: 'TRIGGER_NOTIFICATION', title, body }));
}

function checkAndScheduleReminders() {
    // Legacy reminder check (keeping for backward compatibility if needed, or replace)
    const schedule = JSON.parse(localStorage.getItem(CONFIG.storage.reminders) || '{}');
    const now = new Date();
    const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const currentDay = dayNames[now.getDay()];
    const currentTime = now.toTimeString().slice(0, 5);

    // Check legacy schedule
    if (schedule[currentDay]?.enabled) {
        (schedule[currentDay].times || []).forEach(t => {
            if (t.time === currentTime) scheduleNotification('Keeperlink', `${t.category} linkleri`);
        });
    }

    // Check advanced link reminders
    checkLinkReminders();
}

function checkLinkReminders() {
    const links = getLinks();
    const now = new Date();
    let updated = false;

    links.forEach(link => {
        if (link.reminder && link.reminder.active) {
            const reminderTime = new Date(`${link.reminder.date}T${link.reminder.time}`);

            // If time has passed and not notified recently (within last minute)
            if (now >= reminderTime && (!link.reminder.lastNotified || (now - new Date(link.reminder.lastNotified)) > 60000)) {

                // Send notification
                scheduleNotification(link.title, `Hatırlatıcı: ${link.url}`);

                // Update link state
                link.reminder.lastNotified = now.toISOString();
                updated = true;

                // Handle repetition
                if (link.reminder.repeat !== 'none') {
                    const nextDate = new Date(reminderTime);
                    if (link.reminder.repeat === 'daily') nextDate.setDate(nextDate.getDate() + 1);
                    if (link.reminder.repeat === 'weekly') nextDate.setDate(nextDate.getDate() + 7);
                    if (link.reminder.repeat === 'monthly') nextDate.setMonth(nextDate.getMonth() + 1);

                    link.reminder.date = nextDate.toISOString().split('T')[0];
                    link.reminder.time = nextDate.toTimeString().slice(0, 5);
                } else {
                    // One time reminder - disable after firing
                    link.reminder.active = false;
                }
            }
        }
    });

    if (updated) {
        saveLinks(links);
        // Refresh UI if needed
        if (state.currentPage === 'home') renderLinkList();
    }
}

function initReminderSystem() {
    // Check permissions
    if ('Notification' in window && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
        setTimeout(() => Notification.requestPermission(), 3000);
    }

    // Check every minute
    setInterval(checkAndScheduleReminders, 60000);
    // Initial check
    setTimeout(checkAndScheduleReminders, 5000);
}

function setupReminderUIEvents() {
    $('#reminderToggle')?.addEventListener('click', function () {
        this.classList.toggle('active');
        const details = $('#reminderDetails');
        if (this.classList.contains('active')) {
            details.style.display = 'block';
            // Set default date/time if empty
            if (!$('#reminderDate').value) {
                const now = new Date();
                $('#reminderDate').value = now.toISOString().split('T')[0];
                $('#reminderTime').value = now.toTimeString().slice(0, 5);
            }
        } else {
            details.style.display = 'none';
        }
    });
}



// ========================================
// Socket.io & Real-time Groups
// ========================================
let socket = null;

function initSocket() {
    if (typeof io === 'undefined') return;
    if (!api.isLoggedIn()) return;

    socket = io();

    socket.on('connect', () => {
        console.log('🔌 Socket connected');
        // Join all user's groups
        state.groups.forEach(g => socket.emit('join-group', g.id));
    });

    socket.on('member-joined', (data) => {
        showToast('Yeni üye gruba katıldı!');
        refreshGroupData();
    });

    socket.on('link-shared', (data) => {
        showToast(`Yeni link paylaşıldı: ${data.link.title}`);
        refreshGroupData();
    });

    socket.on('disconnect', () => {
        console.log('🔌 Socket disconnected');
    });
}

async function refreshGroupData() {
    if (!api.isLoggedIn()) return;
    try {
        state.groups = await api.getGroups();
        if (state.currentPage === 'groups') {
            renderPage('groups');
        }
    } catch (err) {
        console.error('Failed to refresh groups:', err);
    }
}

async function openGroupDetail(groupId) {
    try {
        const group = await api.getGroup(groupId);
        const user = api.getUser();
        const isOwner = group.owner_id === user.id;

        $('#groupDetailTitle').textContent = group.name;
        $('#groupDetailContent').innerHTML = `
            <!-- Invite Code -->
            <div class="card" style="margin-bottom: var(--space-md); text-align: center;">
                <p style="color: var(--text-secondary); font-size: 0.75rem; margin-bottom: var(--space-xs);">Davet Kodu</p>
                <p style="font-size: 1.5rem; font-weight: 700; letter-spacing: 4px; color: var(--primary);">${group.invite_code}</p>
                <button class="btn btn-ghost" onclick="copyInviteCode('${group.invite_code}')" style="margin-top: var(--space-sm);">
                    <span class="material-symbols-rounded">content_copy</span>
                    Kopyala
                </button>
            </div>

            <!-- Members -->
            <div style="margin-bottom: var(--space-md);">
                <h4 style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: var(--space-sm);">Üyeler (${group.members.length})</h4>
                <div class="flex flex-col gap-sm">
                    ${group.members.map(m => `
                        <div class="flex items-center gap-md">
                            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(m.name || 'U')}&background=2563eb&color=fff&size=32" 
                                 style="width: 32px; height: 32px; border-radius: 50%;">
                            <span style="flex: 1;">${sanitizeText(m.name || m.email)}</span>
                            ${m.id === group.owner_id ? '<span class="chip" style="font-size: 0.7rem;">Kurucu</span>' : ''}
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Shared Links -->
            <div style="margin-bottom: var(--space-md);">
                <div class="flex items-center justify-between" style="margin-bottom: var(--space-sm);">
                    <h4 style="font-size: 0.875rem; color: var(--text-secondary);">Paylaşılan Linkler (${group.links.length})</h4>
                    <button class="btn btn-ghost" id="shareLinkToGroupBtn" style="font-size: 0.8rem;">
                        <span class="material-symbols-rounded" style="font-size: 1rem;">add</span>
                        Link Paylaş
                    </button>
                </div>
                ${group.links.length === 0 ? `
                    <p style="color: var(--text-tertiary); font-size: 0.875rem; text-align: center; padding: var(--space-lg);">
                        Henüz link paylaşılmadı
                    </p>
                ` : `
                    <div class="flex flex-col gap-sm" style="max-height: 200px; overflow-y: auto;">
                        ${group.links.map(l => `
                            <div class="card" style="padding: var(--space-sm);">
                                <a href="${sanitizeUrl(l.url)}" target="_blank" style="color: var(--text-primary); font-weight: 500; text-decoration: none;">
                                    ${sanitizeText(l.title)}
                                </a>
                                <p style="font-size: 0.75rem; color: var(--text-tertiary);">
                                    ${l.shared_by_name} tarafından paylaşıldı
                                </p>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>

            <!-- Actions -->
            <div class="flex gap-md">
                ${isOwner ? `
                    <button class="btn btn-secondary w-full" id="deleteGroupBtn" style="color: var(--error);">
                        <span class="material-symbols-rounded">delete</span>
                        Grubu Sil
                    </button>
                ` : `
                    <button class="btn btn-secondary w-full" id="leaveGroupBtn">
                        <span class="material-symbols-rounded">logout</span>
                        Gruptan Ayrıl
                    </button>
                `}
            </div>
        `;

        // Event listeners
        $('#shareLinkToGroupBtn')?.addEventListener('click', () => showShareLinkModal(groupId));
        $('#deleteGroupBtn')?.addEventListener('click', () => deleteGroupConfirm(groupId));
        $('#leaveGroupBtn')?.addEventListener('click', () => leaveGroupConfirm(groupId));

        openModal('groupDetailModal');
    } catch (err) {
        showToast('Grup yüklenemedi: ' + err.message, 'error');
    }
}

function copyInviteCode(code) {
    navigator.clipboard.writeText(code);
    showToast('Davet kodu kopyalandı!');
}

function showShareLinkModal(groupId) {
    const links = getLinks();
    if (links.length === 0) {
        showToast('Paylaşacak link yok!', 'error');
        return;
    }

    $('#shareGroupId').value = groupId;

    // Populate link list
    $('#shareLinkList').innerHTML = links.map(l => `
        <div class="card share-link-item" data-link-id="${l.id}" style="padding: var(--space-sm); cursor: pointer; margin-bottom: var(--space-xs);">
            <div class="flex items-center gap-md">
                <div class="settings-item-icon" style="width: 32px; height: 32px; background: ${getCategoryGradient(l.category)};">
                    <span class="material-symbols-rounded" style="font-size: 1rem;">link</span>
                </div>
                <div style="flex: 1; overflow: hidden;">
                    <div style="font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${sanitizeText(l.title)}
                    </div>
                    <div style="font-size: 0.75rem; color: var(--text-tertiary);">
                        ${extractDomain(l.url)}
                    </div>
                </div>
                <span class="material-symbols-rounded" style="color: var(--primary);">send</span>
            </div>
        </div>
    `).join('');

    // Add click listeners
    $$('.share-link-item').forEach(item => {
        item.addEventListener('click', async () => {
            const linkId = item.dataset.linkId;
            const grpId = $('#shareGroupId').value;
            try {
                await api.shareLink(grpId, linkId);
                closeModal('shareLinkModal');
                showToast('Link gruba paylaşıldı!');
                openGroupDetail(grpId);
            } catch (err) {
                showToast('Paylaşım başarısız: ' + err.message, 'error');
            }
        });
    });

    openModal('shareLinkModal');
}

async function deleteGroupConfirm(groupId) {
    if (!confirm('Bu grubu silmek istediğinize emin misiniz?')) return;
    try {
        await api.deleteGroup(groupId);
        closeModal('groupDetailModal');
        await refreshGroupData();
        showToast('Grup silindi');
    } catch (err) {
        showToast('Silinemedi: ' + err.message, 'error');
    }
}

async function leaveGroupConfirm(groupId) {
    if (!confirm('Bu gruptan ayrılmak istediğinize emin misiniz?')) return;
    try {
        await api.leaveGroup(groupId);
        closeModal('groupDetailModal');
        await refreshGroupData();
        showToast('Gruptan ayrıldınız');
    } catch (err) {
        showToast('Ayrılamadı: ' + err.message, 'error');
    }
}

// ========================================
// Auth UI Functions
// ========================================
let authMode = 'login'; // 'login' or 'register'

function openAuthModal(mode = 'login') {
    authMode = mode;
    updateAuthUI();
    openModal('authModal');
}

function updateAuthUI() {
    const isLogin = authMode === 'login';
    $('#authModalTitle').textContent = isLogin ? 'Giriş Yap' : 'Kayıt Ol';
    $('#authSubmitText').textContent = isLogin ? 'Giriş Yap' : 'Kayıt Ol';
    $('#authToggleText').textContent = isLogin ? 'Hesabınız yok mu?' : 'Zaten hesabınız var mı?';
    $('#authToggleBtn').textContent = isLogin ? 'Kayıt Ol' : 'Giriş Yap';
    $('#nameGroup').style.display = isLogin ? 'none' : 'block';
    $('#authError').style.display = 'none';
}

function showAuthError(message) {
    const el = $('#authError');
    el.textContent = message;
    el.style.display = 'block';
}

async function handleAuthSubmit(e) {
    e.preventDefault();
    const email = $('#authEmail').value.trim();
    const password = $('#authPassword').value;
    const name = $('#authName').value.trim();

    if (!email || !password) {
        showAuthError('E-posta ve şifre gerekli');
        return;
    }

    const btn = $('#authSubmitBtn');
    btn.disabled = true;

    try {
        if (authMode === 'login') {
            await api.login(email, password);
            showToast('Giriş başarılı!');
        } else {
            if (password.length < 6) {
                showAuthError('Şifre en az 6 karakter olmalı');
                btn.disabled = false;
                return;
            }
            await api.register(email, password, name);
            showToast('Kayıt başarılı!');
        }
        closeModal('authModal');
        await loadUserData();
        updateProfileUI();
        renderPage('home');
    } catch (err) {
        showAuthError(err.message || 'Bir hata oluştu');
    }

    btn.disabled = false;
}

function handleLogout() {
    api.logout();
    state.links = [];
    state.categories = [];
    state.groups = [];
    updateProfileUI();
    showToast('Çıkış yapıldı');
    renderPage('home');
}

function updateProfileUI() {
    const user = api.getUser();
    const profileSection = $('.card:has(img[alt="User"])');
    if (profileSection && user) {
        profileSection.querySelector('h3').textContent = user.name || user.email.split('@')[0];
    }
}

async function loadUserData() {
    if (!api.isLoggedIn()) return;
    try {
        // PERFOR SYNC: Push local, get cloud merged
        const rawLocal = JSON.parse(localStorage.getItem('keeperlink_links') || '[]');
        if (rawLocal.length > 0) {
            showToast('Senkronize ediliyor...', 'info');
        }

        const [syncedLinks, categories, groups] = await Promise.all([
            api.syncLinks(rawLocal),
            api.getCategories(),
            api.getGroups()
        ]);

        state.links = syncedLinks;
        saveLinks(syncedLinks); // Update local cache with server data (IDs updated)

        state.categories = categories;
        state.groups = groups;

        console.log('Sync completed:', syncedLinks.length, 'links');
    } catch (err) {
        console.error('Failed to load user data:', err);
        showToast('Veri yükleme hatası, yerel kopya kullanılıyor', 'error');
    }
}

// Override data functions if logged in
const _originalGetLinks = getLinks;
const _originalAddLink = addLink;
const _originalDeleteLink = deleteLink;

// Hybrid getLinks - uses API if logged in, localStorage otherwise
function getLinksHybrid() {
    if (typeof api !== 'undefined' && api.isLoggedIn()) return state.links;
    return _originalGetLinks();
}

async function addLinkAsync(url, title, category, reminder, folderId = 0) {
    if (api.isLoggedIn()) {
        const link = await api.createLink(url, title, category, reminder, folderId);
        state.links.unshift(link);
        return link;
    }
    // Local add (assumes local logic updated or ignores extra param)
    const newLink = _originalAddLink(url, title, category, reminder);
    if (folderId && newLink) {
        newLink.folderId = folderId;
        // saveLinks(state.links); // originalAddLink saves, but we modify after. Ideally refactor original.
        // For now, hack: update link in state and save manually if local
        const saved = state.links.find(l => l.id === newLink.id);
        if (saved) {
            saved.folderId = folderId;
            localStorage.setItem(CONFIG.storage.links, JSON.stringify(state.links));
        }
    }
    return newLink;
}

async function deleteLinkAsync(id) {
    if (typeof api !== 'undefined' && api.isLoggedIn()) {
        await api.deleteLink(id);
        state.links = state.links.filter(l => String(l.id) !== String(id));
    } else {
        // Local storage delete
        deleteLink(id);
        state.links = getLinks();
    }
}

// Start app
document.addEventListener('DOMContentLoaded', async () => {
    initTheme();
    applyLanguage();

    // Check if logged in and load data
    if (typeof api !== 'undefined' && api.isLoggedIn()) {
        await loadUserData();
    } else {
        state.links = getLinks();
        state.categories = getCategories();
    }

    setTimeout(() => $('#initialLoader')?.classList.add('hide'), 500);

    renderPage('home');
    setupChat();
    initPWA();

    // Navigation
    $$('.nav-item').forEach(item => {
        item.addEventListener('click', () => renderPage(item.dataset.page));
    });

    // FAB
    $('#fabBtn')?.addEventListener('click', () => {
        populateCategorySelect();
        openModal('addLinkModal');
        checkClipboard();
    });

    // UX: Handle URL input changes (AI detection + Title clearing)
    $('#urlInput')?.addEventListener('input', debounce(handleUrlInput, 800));

    // Modals
    $('#closeAddModal')?.addEventListener('click', () => closeModal('addLinkModal'));
    $('#modalBackdrop')?.addEventListener('click', closeAllModals);

    // Initial Intent Handling (Shortcuts & Share Target)
    handlePWAIntent();

    // Save Link (updated for async)
    $('#saveLinkBtn')?.addEventListener('click', async () => {
        const url = $('#urlInput').value.trim();
        const title = $('#titleInput').value.trim();
        const category = $('#categorySelect').value;
        const hasReminder = $('#reminderToggle').classList.contains('active');

        let reminderData = null;
        if (hasReminder) {
            const date = $('#reminderDate').value;
            const time = $('#reminderTime').value;
            const repeat = $('#reminderRepeat').value;

            if (!date || !time) {
                showToast(getText('select_time'), 'error');
                return;
            }
            reminderData = { date, time, repeat };
        }

        if (!url) { showToast('URL gerekli!', 'error'); return; }
        if (!sanitizeUrl(url)) { showToast('Geçersiz URL!', 'error'); return; }

        await addLinkAsync(url, title, category, reminderData);
        closeModal('addLinkModal');
        $('#urlInput').value = '';
        $('#titleInput').value = '';
        $('#aiCategoryStatus').textContent = getText('add_ai_waiting');
        $('#reminderToggle').classList.remove('active');
        $('#reminderDetails').style.display = 'none';
        $('#reminderDate').value = '';
        $('#reminderTime').value = '';
        $('#reminderRepeat').value = 'none';

        renderPage('home');
        showToast(getText('toast_link_saved'));
    });

    $('#urlInput')?.addEventListener('input', debounce(handleUrlInput, 500));

    // Reminder events initialized
    setupReminderUIEvents();
    initReminderSystem();

    // Folder events
    setupFolderModalEvents();

    // Chat
    $('#chatFab')?.addEventListener('click', () => $('#chatContainer').classList.add('active'));
    $('#closeChatBtn')?.addEventListener('click', () => $('#chatContainer').classList.remove('active'));
    $('#chatForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = $('#chatInput');
        const text = input.value.trim();
        if (!text) return;
        addChatMessage(text, true);
        input.value = '';
        const reply = await processChatCommand(text);
        addChatMessage(reply);
    });

    // Import
    $('#closeImportModal')?.addEventListener('click', () => closeModal('importModal'));
    $('#importDropZone')?.addEventListener('click', () => $('#importFileInput').click());
    $('#importFileInput')?.addEventListener('change', handleImportFile);

    // Edit Link Modal
    $('#closeEditLinkModal')?.addEventListener('click', () => closeModal('editLinkModal'));
    $('#saveEditLinkBtn')?.addEventListener('click', saveEditedLink);
    $('#deleteLinkBtn')?.addEventListener('click', async () => {
        const id = $('#editLinkId').value;
        if (confirm(getText('confirm_delete'))) {
            closeModal('editLinkModal');
            try {
                await deleteLinkAsync(id);
                renderPage('home');
                showToast(getText('toast_link_deleted'));
            } catch (err) {
                showToast(getText('toast_delete_fail'), 'error');
            }
        }
    });

    // Categories
    $('#menuBtn')?.addEventListener('click', () => { populateCategoryDrawer(); openModal('categoryDrawer'); });
    $('#closeCategoryDrawer')?.addEventListener('click', () => closeModal('categoryDrawer'));
    $('#addCategoryForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = $('#newCategoryInput');
        const name = input.value.trim();
        if (name && saveCategory(name)) { input.value = ''; populateCategoryDrawer(); showToast('Kategori eklendi!'); }
    });

    // Auth events
    $('#closeAuthModal')?.addEventListener('click', () => closeModal('authModal'));
    $('#authToggleBtn')?.addEventListener('click', () => {
        authMode = authMode === 'login' ? 'register' : 'login';
        updateAuthUI();
    });
    $('#authForm')?.addEventListener('submit', handleAuthSubmit);

    // Group modals
    $('#closeCreateGroupModal')?.addEventListener('click', () => closeModal('createGroupModal'));
    $('#closeJoinGroupModal')?.addEventListener('click', () => closeModal('joinGroupModal'));
    $('#closeGroupDetailModal')?.addEventListener('click', () => closeModal('groupDetailModal'));
    $('#closeShareLinkModal')?.addEventListener('click', () => closeModal('shareLinkModal'));

    $('#confirmCreateGroupBtn')?.addEventListener('click', async () => {
        const name = $('#groupNameInput').value.trim();
        if (!name) { showToast('Grup adı gerekli!', 'error'); return; }
        try {
            await api.createGroup(name);
            closeModal('createGroupModal');
            $('#groupNameInput').value = '';
            await refreshGroupData();
            showToast('Grup oluşturuldu!');
        } catch (err) {
            showToast('Grup oluşturulamadı: ' + err.message, 'error');
        }
    });

    $('#confirmJoinGroupBtn')?.addEventListener('click', async () => {
        const code = $('#inviteCodeInput').value.trim();
        if (!code) { showToast('Davet kodu gerekli!', 'error'); return; }
        try {
            await api.joinGroup(code);
            closeModal('joinGroupModal');
            $('#inviteCodeInput').value = '';
            await refreshGroupData();
            showToast('Gruba katıldınız!');
        } catch (err) {
            showToast('Katılamadı: ' + err.message, 'error');
        }
    });

    // Initialize Socket.io if logged in
    // Initialize Socket.io if logged in
    if (typeof api !== 'undefined' && api.isLoggedIn()) {
        initSocket();
    }

    // Notifications handled by initReminderSystem
    // Request permission on first interaction if needed
    document.body.addEventListener('click', async function req() {
        if (Notification.permission === 'default') {
            await Notification.requestPermission();
        }
        document.body.removeEventListener('click', req);
    }, { once: true });

    // Reminder events initialized
    setupReminderUIEvents();
    initReminderSystem();
});

function setupReminderUIEvents() {
    const toggle = $('#reminderToggle');
    if (!toggle) return;

    toggle.onclick = function () {
        this.classList.toggle('active');
        const details = $('#reminderDetails');
        if (this.classList.contains('active')) {
            details.style.display = 'block';
            // Set default date/time if empty
            if (!$('#reminderDate').value) {
                const now = new Date();
                $('#reminderDate').value = now.toISOString().split('T')[0];
                $('#reminderTime').value = now.toTimeString().slice(0, 5);
            }
        } else {
            details.style.display = 'none';
        }
    };
}

// PWA Intent Handling (Shortcuts & Share Target)
function handlePWAIntent() {
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');

    // Share Target params
    const shareTitle = urlParams.get('share_title');
    const shareText = urlParams.get('share_text');
    const shareUrl = urlParams.get('share_url');

    if (action === 'add' || shareTitle || shareText || shareUrl) {
        // Delay slightly to ensure DOM/Modal logic is ready
        setTimeout(() => {
            populateCategorySelect();
            openModal('addLinkModal');

            // Handle Share Content
            if (shareUrl || shareText) {
                let finalUrl = shareUrl;
                let finalTitle = shareTitle;

                // Try to extract URL from text if URL param is empty
                if (!finalUrl && shareText) {
                    const urlMatch = shareText.match(/https?:\/\/[^\s]+/);
                    if (urlMatch) {
                        finalUrl = urlMatch[0];
                        if (!finalTitle) {
                            finalTitle = shareText.replace(finalUrl, '').trim();
                        }
                    } else if (!finalTitle) {
                        finalTitle = shareText;
                    }
                }

                if (finalUrl) {
                    $('#urlInput').value = finalUrl;
                    $('#urlInput').dispatchEvent(new Event('input'));
                }
                if (finalTitle) $('#titleInput').value = finalTitle;
            }

            // Clean URL
            const newUrl = window.location.pathname;
            window.history.replaceState({}, document.title, newUrl);
        }, 100);
    }
}

// Expose functions globally
window.openAuthModal = openAuthModal;
window.handleLogout = handleLogout;
window.copyInviteCode = copyInviteCode;


