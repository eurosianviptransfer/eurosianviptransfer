export type AdminCopy = {
  title: string;
  subtitle: string;
  pricingTable: string;
  sections: {
    liveOnline: string;
    fleetDrivers: string;
    greeters: string;
    reservations: string;
  };
  toolbar: {
    overview: string;
    analytics: string;
    settings: string;
  };
  hero: {
    badge: string;
    headline: string;
    description: string;
  };
  summary: {
    title: string;
    live: string;
    pending: string;
    approved: string;
    completed: string;
    liveOperations: string;
    noItems: string;
    pendingReservations: string;
    pendingAssignments: string;
    completedItems: string;
  };
  stageLabels: Record<string, string>;
  bookingCard: {
    smallVehicle: string;
    largeVehicle: string;
    awaitingAdmin: string;
  };
  report: {
    title: string;
    subtitle: string;
    exportXlsx: string;
    exportCsv: string;
    exportPdf: string;
    print: string;
    filteredReservations: string;
    pendingLive: string;
    completedRevenue: string;
    completedJobs: string;
    collected: string;
    paymentStatus: string;
    totalPayout: string;
    filtersTitle: string;
    filtersSubtitle: string;
    filtersClear: string;
    statusLabel: string;
    paymentLabel: string;
    vehicleTypeLabel: string;
    driverLabel: string;
    greeterLabel: string;
    fromLabel: string;
    toLabel: string;
    searchLabel: string;
    searchPlaceholder: string;
    distributionTitle: string;
    financeTitle: string;
    lastSevenDaysTitle: string;
    reportTitle: string;
    reportSubtitle: string;
    noResults: string;
    tableHeaders: {
      codeDate: string;
      guest: string;
      route: string;
      assignment: string;
      status: string;
      payment: string;
      amount: string;
      payout: string;
    };
    emptyState: string;
  };
  profile: {
    title: string;
    subtitle: string;
    submit: string;
    loading: string;
    upload: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      supplier: string;
      bio: string;
      theme: string;
      language: string;
      currentPassword: string;
      newPassword: string;
    };
    messages: {
      success: string;
      imageSuccess: string;
      imageError: string;
      saveError: string;
    };
  };
  fleet: {
    title: string;
    subtitle: string;
    tabVehicles: string;
    tabDrivers: string;
    tabGreeters: string;
    addVehicle: string;
    addDriver: string;
    addGreeter: string;
    closeForm: string;
    createRecord: string;
    creating: string;
    save: string;
    cancel: string;
    done: string;
    copyInfo: string;
    labelPlate: string;
    labelModel: string;
    labelVehicleType: string;
    labelDriver: string;
    labelFullName: string;
    labelPhone: string;
    labelVehiclePlate: string;
    labelVehicleModel: string;
    placeholderPlate: string;
    placeholderModel: string;
    placeholderName: string;
    placeholderPhone: string;
    active: string;
    passive: string;
    activeVehicle: string;
    activePersonnel: string;
    driverUnassigned: string;
    unassigned: string;
    updateFailed: string;
    createFailed: string;
    infoCopied: string;
    loginPassword: string;
    recordsCount: string;
    resetInfo: string;
    copyCredentials: string;
    close: string;
    searchLabel: string;
    statusLabel: string;
    statusAll: string;
    statusActive: string;
    statusInactive: string;
    vehicleTypeAll: string;
    noResults: string;
    successInfo: string;
    labelName: string;
    labelPassword: string;
    edit: string;
    resetPassword: string;
    vehicle: string;
    phoneNotAdded: string;
    sizeSmall: string;
    sizeLarge: string;
  };
};

export function getAdminCopy(locale: string): AdminCopy {
  return adminCopy[locale] ?? adminCopy.en;
}

export const adminCopy: Record<string, AdminCopy> = {
  tr: {
    title: "Admin — Operasyon Panosu",
    subtitle: "Güncel operasyon akışını, finans verisini ve ekip durumunu tek ekrandan yönetin.",
    pricingTable: "Fiyat tablosu →",
    sections: { liveOnline: "Canlı online", fleetDrivers: "Araç & şoför", greeters: "Karşılamacılar", reservations: "Rezervasyonlar" },
    toolbar: { overview: "Özet", analytics: "Raporlar", settings: "Ayarlar" },
    hero: { badge: "Modern operasyon merkezi", headline: "Operasyon akışınızı daha net yönetin", description: "Canlı durumlar, raporlar ve ekip takibi tek bir deneyimde birleşti." },
    summary: {
      title: "Rezervasyon Yönetimi",
      live: "Canlı",
      pending: "Onay bekleyen",
      approved: "Atama bekleyen",
      completed: "Tamamlanan",
      liveOperations: "Canlı Operasyon",
      noItems: "Yok.",
      pendingReservations: "Rezervasyonlar — Onay Bekleyenler",
      pendingAssignments: "Atama Bekleyenler",
      completedItems: "Tamamlananlar",
    },
    stageLabels: { ASSIGNED: "Atandı", GREETER_CONFIRMED: "Karşılamacıda", EN_ROUTE: "Yolda", DROPPED_OFF: "Otelde Bırakıldı" },
    bookingCard: { smallVehicle: "Küçük araç — karşılamacı zorunlu", largeVehicle: "Büyük araç — karşılamacı opsiyonel", awaitingAdmin: "Admin tamamlaması bekleniyor" },
    report: {
      title: "Yönetim · Raporlama Merkezi",
      subtitle: "Operasyon analitiği",
      exportXlsx: "Excel (.xlsx)",
      exportCsv: "CSV",
      exportPdf: "PDF",
      print: "Yazdır",
      filteredReservations: "Filtrelenen rezervasyon",
      pendingLive: "bekleyen · canlı",
      completedRevenue: "Tamamlanan ciro",
      completedJobs: "tamamlanan iş",
      collected: "Tahsil edilen",
      paymentStatus: "Ödeme durumu: ödendi",
      totalPayout: "Toplam hakediş",
      filtersTitle: "Detaylı filtreleme",
      filtersSubtitle: "Birden fazla filtreyi birlikte kullanabilirsiniz.",
      filtersClear: "Filtreleri temizle",
      statusLabel: "Durum",
      paymentLabel: "Ödeme",
      vehicleTypeLabel: "Araç tipi",
      driverLabel: "Şoför",
      greeterLabel: "Karşılamacı",
      fromLabel: "Başlangıç",
      toLabel: "Bitiş",
      searchLabel: "Ara",
      searchPlaceholder: "Kod, misafir, destinasyon, uçuş...",
      distributionTitle: "Dağılım",
      financeTitle: "Finans",
      lastSevenDaysTitle: "Son 7 gün",
      reportTitle: "Operasyon raporu",
      reportSubtitle: "Tamamlanan ve filtrelenen işler",
      noResults: "Filtreye uyan kayıt bulunamadı.",
      tableHeaders: { codeDate: "Kod / tarih", guest: "Misafir", route: "Güzergâh", assignment: "Atama", status: "Durum", payment: "Ödeme", amount: "Tutar", payout: "Hakediş" },
      emptyState: "kayıt",
    },
    profile: {
      title: "Profil & Ayarlar",
      subtitle: "İsim, e-posta, şifre, dil, tema ve profil fotoğrafını burada yönetebilirsiniz.",
      submit: "Profili kaydet",
      loading: "Kaydediliyor…",
      upload: "Profil resmi yükle",
      fields: { name: "Ad Soyad", email: "E-posta", phone: "Telefon", supplier: "Firma / tedarik adı", bio: "Kısa bio", theme: "Tema", language: "Dil", currentPassword: "Mevcut şifre", newPassword: "Yeni şifre" },
      messages: { success: "Profil başarıyla güncellendi.", imageSuccess: "Profil resmi güncellendi.", imageError: "Profil resmi yüklenemedi.", saveError: "Profil güncellenemedi." },
    },
    fleet: {
      title: "Filo ve ekip yönetimi",
      subtitle: "Araçlarınızı, şoförlerinizi ve karşılamacılarınızı tek panelden yönetin.",
      tabVehicles: "Araçlar",
      tabDrivers: "Şoförler",
      tabGreeters: "Karşılamacılar",
      addVehicle: "+ Yeni araç ekle",
      addDriver: "+ Yeni şoför ekle",
      addGreeter: "+ Yeni karşılamacı ekle",
      closeForm: "Formu kapat",
      createRecord: "Yeni kayıt",
      creating: "Kaydediliyor…",
      save: "Kaydet",
      cancel: "Vazgeç",
      done: "Tamam",
      copyInfo: "Bilgileri Kopyala",
      labelPlate: "Plaka",
      labelModel: "Model",
      labelVehicleType: "Araç tipi",
      labelDriver: "Şoför",
      labelFullName: "Ad soyad",
      labelPhone: "Telefon",
      labelVehiclePlate: "Araç plakası",
      labelVehicleModel: "Araç modeli",
      placeholderPlate: "07 EVT 99",
      placeholderModel: "Mercedes Vito",
      placeholderName: "Ad Soyad",
      placeholderPhone: "+90...",
      active: "Aktif",
      passive: "Pasif",
      activeVehicle: "Aktif araç",
      activePersonnel: "Aktif personel",
      driverUnassigned: "Şoför atanmamış",
      unassigned: "Atanmamış",
      updateFailed: "Güncelleme yapılamadı.",
      createFailed: "Kayıt oluşturulamadı.",
      infoCopied: "Giriş bilgileri panoya kopyalandı!",
      loginPassword: "Giriş Şifresi:",
      recordsCount: "kayıt",
      resetInfo: "Aşağıdaki yeni geçici şifreyi personel ile paylaşın. Güvenlik nedeniyle tekrar gösterilmeyecektir.",
      copyCredentials: "Bilgileri Kopyala",
      close: "Kapat",
      searchLabel: "Ara",
      statusLabel: "Durum",
      statusAll: "Tüm durumlar",
      statusActive: "Aktif",
      statusInactive: "Pasif",
      vehicleTypeAll: "Tüm tipler",
      noResults: "Aramanızla eşleşen kayıt bulunamadı.",
      successInfo: "Aşağıdaki geçici şifreyi personel ile paylaşın. Bu şifre güvenlik nedeniyle tekrar gösterilmeyecektir.",
      labelName: "Ad Soyad:",
      labelPassword: "Giriş Şifresi:",
      edit: "Düzenle",
      resetPassword: "Şifreyi Sıfırla",
      vehicle: "Araç",
      phoneNotAdded: "Telefon eklenmemiş",
      sizeSmall: "Küçük",
      sizeLarge: "Büyük",
    },
  },
  en: {
    title: "Admin — Operations Dashboard",
    subtitle: "Monitor operations, finance and team status from a single modern workspace.",
    pricingTable: "Pricing table →",
    sections: { liveOnline: "Live online", fleetDrivers: "Vehicles & drivers", greeters: "Greeters", reservations: "Reservations" },
    toolbar: { overview: "Overview", analytics: "Reports", settings: "Settings" },
    hero: { badge: "Modern operations hub", headline: "Run your workflow with clarity", description: "Live statuses, reports and team coordination now live in one focused experience." },
    summary: {
      title: "Reservation Management",
      live: "Live",
      pending: "Pending approval",
      approved: "Pending assignment",
      completed: "Completed",
      liveOperations: "Live Operations",
      noItems: "None.",
      pendingReservations: "Reservations — Pending Approval",
      pendingAssignments: "Pending Assignments",
      completedItems: "Completed",
    },
    stageLabels: { ASSIGNED: "Assigned", GREETER_CONFIRMED: "Greeter confirmed", EN_ROUTE: "En route", DROPPED_OFF: "Dropped off" },
    bookingCard: { smallVehicle: "Small vehicle — greeter required", largeVehicle: "Large vehicle — greeter optional", awaitingAdmin: "Awaiting admin completion" },
    report: {
      title: "Management · Reporting Center",
      subtitle: "Operations analytics",
      exportXlsx: "Excel (.xlsx)",
      exportCsv: "CSV",
      exportPdf: "PDF",
      print: "Print",
      filteredReservations: "Filtered reservations",
      pendingLive: "pending · live",
      completedRevenue: "Completed revenue",
      completedJobs: "completed jobs",
      collected: "Collected",
      paymentStatus: "Payment status: paid",
      totalPayout: "Total payout",
      filtersTitle: "Advanced filters",
      filtersSubtitle: "You can combine multiple filters at once.",
      filtersClear: "Clear filters",
      statusLabel: "Status",
      paymentLabel: "Payment",
      vehicleTypeLabel: "Vehicle type",
      driverLabel: "Driver",
      greeterLabel: "Greeter",
      fromLabel: "From",
      toLabel: "To",
      searchLabel: "Search",
      searchPlaceholder: "Code, guest, destination, flight...",
      distributionTitle: "Distribution",
      financeTitle: "Finance",
      lastSevenDaysTitle: "Last 7 days",
      reportTitle: "Operations report",
      reportSubtitle: "Completed and filtered jobs",
      noResults: "No records matched the filters.",
      tableHeaders: { codeDate: "Code / date", guest: "Guest", route: "Route", assignment: "Assignment", status: "Status", payment: "Payment", amount: "Amount", payout: "Payout" },
      emptyState: "records",
    },
    profile: {
      title: "Profile & Settings",
      subtitle: "Manage your name, email, password, language, theme and profile photo here.",
      submit: "Save profile",
      loading: "Saving…",
      upload: "Upload profile photo",
      fields: { name: "Full name", email: "Email", phone: "Phone", supplier: "Company / supplier name", bio: "Short bio", theme: "Theme", language: "Language", currentPassword: "Current password", newPassword: "New password" },
      messages: { success: "Profile updated successfully.", imageSuccess: "Profile photo updated.", imageError: "Could not upload the profile photo.", saveError: "Could not update the profile." },
    },
    fleet: {
      title: "Fleet & team management",
      subtitle: "Manage your vehicles, drivers and greeters from a single panel.",
      tabVehicles: "Vehicles",
      tabDrivers: "Drivers",
      tabGreeters: "Greeters",
      addVehicle: "+ Add vehicle",
      addDriver: "+ Add driver",
      addGreeter: "+ Add greeter",
      closeForm: "Close form",
      createRecord: "New record",
      creating: "Saving…",
      save: "Save",
      cancel: "Cancel",
      done: "Done",
      copyInfo: "Copy info",
      labelPlate: "Plate",
      labelModel: "Model",
      labelVehicleType: "Vehicle type",
      labelDriver: "Driver",
      labelFullName: "Full name",
      labelPhone: "Phone",
      labelVehiclePlate: "Vehicle plate",
      labelVehicleModel: "Vehicle model",
      placeholderPlate: "07 EVT 99",
      placeholderModel: "Mercedes Vito",
      placeholderName: "Full name",
      placeholderPhone: "+90...",
      active: "Active",
      passive: "Passive",
      activeVehicle: "Active vehicle",
      activePersonnel: "Active personnel",
      driverUnassigned: "Driver unassigned",
      unassigned: "Unassigned",
      updateFailed: "Update failed.",
      createFailed: "Create failed.",
      infoCopied: "Login info copied to clipboard!",
      loginPassword: "Login password:",
      recordsCount: "records",
      resetInfo: "Share the following temporary password with the staff. It will not be shown again for security reasons.",
      copyCredentials: "Copy info",
      close: "Close",
      searchLabel: "Search",
      statusLabel: "Status",
      statusAll: "All statuses",
      statusActive: "Active",
      statusInactive: "Inactive",
      vehicleTypeAll: "All types",
      noResults: "No records matched your search.",
      successInfo: "Share the following temporary password with the staff. This password will not be shown again for security reasons.",
      labelName: "Full name:",
      labelPassword: "Login password:",
      edit: "Edit",
      resetPassword: "Reset Password",
      vehicle: "Vehicle",
      phoneNotAdded: "Phone not added",
      sizeSmall: "Small",
      sizeLarge: "Large",
    },
  },
  de: {
    title: "Admin — Betriebsübersicht",
    subtitle: "Verfolgen Sie Betrieb, Finanzen und Teamstatus in einem modernen Arbeitsbereich.",
    pricingTable: "Preistabelle →",
    sections: { liveOnline: "Live online", fleetDrivers: "Fahrzeuge & Fahrer", greeters: "Begrüßer", reservations: "Reservierungen" },
    toolbar: { overview: "Übersicht", analytics: "Berichte", settings: "Einstellungen" },
    hero: { badge: "Modernes Operations-Center", headline: "Steuern Sie Ihren Workflow mit Klarheit", description: "Live-Status, Berichte und Teamkoordination jetzt in einem fokussierten Erlebnis." },
    summary: {
      title: "Reservierungsverwaltung",
      live: "Live",
      pending: "Genehmigung ausstehend",
      approved: "Zuordnung ausstehend",
      completed: "Abgeschlossen",
      liveOperations: "Live-Operationen",
      noItems: "Keine.",
      pendingReservations: "Reservierungen — Ausstehende Genehmigung",
      pendingAssignments: "Ausstehende Zuordnungen",
      completedItems: "Abgeschlossen",
    },
    stageLabels: { ASSIGNED: "Zugewiesen", GREETER_CONFIRMED: "Begrüßer bestätigt", EN_ROUTE: "Unterwegs", DROPPED_OFF: "Abgesetzt" },
    bookingCard: { smallVehicle: "Kleines Fahrzeug — Begrüßer erforderlich", largeVehicle: "Großes Fahrzeug — Begrüßer optional", awaitingAdmin: "Warte auf Admin-Abschluss" },
    report: {
      title: "Management · Berichtscenter",
      subtitle: "Operationsanalyse",
      exportXlsx: "Excel (.xlsx)",
      exportCsv: "CSV",
      exportPdf: "PDF",
      print: "Drucken",
      filteredReservations: "Gefilterte Reservierungen",
      pendingLive: "ausstehend · live",
      completedRevenue: "Abgeschlossener Umsatz",
      completedJobs: "abgeschlossene Aufträge",
      collected: "Eingezogen",
      paymentStatus: "Zahlungsstatus: bezahlt",
      totalPayout: "Gesamtauszahlung",
      filtersTitle: "Detaillierte Filter",
      filtersSubtitle: "Sie können mehrere Filter gleichzeitig verwenden.",
      filtersClear: "Filter löschen",
      statusLabel: "Status",
      paymentLabel: "Zahlung",
      vehicleTypeLabel: "Fahrzeugtyp",
      driverLabel: "Fahrer",
      greeterLabel: "Begrüßer",
      fromLabel: "Von",
      toLabel: "Bis",
      searchLabel: "Suche",
      searchPlaceholder: "Code, Gast, Ziel, Flug...",
      distributionTitle: "Verteilung",
      financeTitle: "Finanzen",
      lastSevenDaysTitle: "Letzte 7 Tage",
      reportTitle: "Operationsbericht",
      reportSubtitle: "Abgeschlossene und gefilterte Aufträge",
      noResults: "Keine Datensätze entsprechen den Filtern.",
      tableHeaders: { codeDate: "Code / Datum", guest: "Gast", route: "Route", assignment: "Zuweisung", status: "Status", payment: "Zahlung", amount: "Betrag", payout: "Auszahlung" },
      emptyState: "Datensätze",
    },
    profile: {
      title: "Profil & Einstellungen",
      subtitle: "Verwalten Sie hier Ihren Namen, Ihre E-Mail, Ihr Passwort, Ihre Sprache, Ihr Thema und Ihr Profilfoto.",
      submit: "Profil speichern",
      loading: "Wird gespeichert…",
      upload: "Profilfoto hochladen",
      fields: { name: "Vollständiger Name", email: "E-Mail", phone: "Telefon", supplier: "Firma / Lieferantenname", bio: "Kurzbiografie", theme: "Thema", language: "Sprache", currentPassword: "Aktuelles Passwort", newPassword: "Neues Passwort" },
      messages: { success: "Profil erfolgreich aktualisiert.", imageSuccess: "Profilfoto aktualisiert.", imageError: "Profilfoto konnte nicht hochgeladen werden.", saveError: "Profil konnte nicht aktualisiert werden." },
    },
    fleet: {
      title: "Fuhrwagen- und Teamverwaltung",
      subtitle: "Verwalten Sie Ihre Fahrzeuge, Fahrer und Begrüßer in einem einzigen Bedienfeld.",
      tabVehicles: "Fahrzeuge",
      tabDrivers: "Fahrer",
      tabGreeters: "Begrüßer",
      addVehicle: "+ Fahrzeug hinzufügen",
      addDriver: "+ Fahrer hinzufügen",
      addGreeter: "+ Begrüßer hinzufügen",
      closeForm: "Formular schließen",
      createRecord: "Neuer Datensatz",
      creating: "Wird gespeichert…",
      save: "Speichern",
      cancel: "Abbrechen",
      done: "Fertig",
      copyInfo: "Info kopieren",
      labelPlate: "Kennzeichen",
      labelModel: "Modell",
      labelVehicleType: "Fahrzeugtyp",
      labelDriver: "Fahrer",
      labelFullName: "Vollständiger Name",
      labelPhone: "Telefon",
      labelVehiclePlate: "Fahrzeugkennzeichen",
      labelVehicleModel: "Fahrzeugmodell",
      placeholderPlate: "07 EVT 99",
      placeholderModel: "Mercedes Vito",
      placeholderName: "Vollständiger Name",
      placeholderPhone: "+90...",
      active: "Aktiv",
      passive: "Passiv",
      activeVehicle: "Aktives Fahrzeug",
      activePersonnel: "Aktives Personal",
      driverUnassigned: "Fahrer nicht zugewiesen",
      unassigned: "Nicht zugewiesen",
      updateFailed: "Aktualisierung fehlgeschlagen.",
      createFailed: "Erstellung fehlgeschlagen.",
      infoCopied: "Login-Informationen in die Zwischenablage kopiert!",
      loginPassword: "Login-Passwort:",
      recordsCount: "Datensätze",
      resetInfo: "Teilen Sie das folgende temporäre Passwort mit dem Personal. Es wird aus Sicherheitsgründen nicht wieder angezeigt.",
      copyCredentials: "Info kopieren",
      close: "Schließen",
      searchLabel: "Suchen",
      statusLabel: "Status",
      statusAll: "Alle Status",
      statusActive: "Aktiv",
      statusInactive: "Inaktiv",
      vehicleTypeAll: "Alle Typen",
      noResults: "Keine Datensätze entsprechen Ihrer Suche.",
      successInfo: "Teilen Sie das folgende temporäre Passwort mit dem Personal. Dieses Passwort wird aus Sicherheitsgründen nicht wieder angezeigt.",
      labelName: "Vollständiger Name:",
      labelPassword: "Login-Passwort:",
      edit: "Bearbeiten",
      resetPassword: "Passwort zurücksetzen",
      vehicle: "Fahrzeug",
      phoneNotAdded: "Telefon nicht hinzugefügt",
      sizeSmall: "Klein",
      sizeLarge: "Groß",
    },
  },
};
