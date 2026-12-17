import { SupportedLanguage } from '@/types/language';

export interface TranslationsMap {
  common: {
    language: string;
    theme: string;
    selectTheme: string;
    themeOptions: string;
    themeAriaPrefix: string;
    activeSelection: string;
    contrastVerified: string;
    copied: string;
    copyAria: (phone: string) => string;
    copiedAria: (phone: string) => string;
    scrollToTopAria: string;
    scrollToTopTitle: string;
    loading: string;
    optional: string;
    required: string;
  };
  topbar: {
    helpText: string;
    roadsideText: string;
    statusOpen: string;
    statusLunch: string;
    statusClosed: string;
  };
  header: {
    brandSubtitle: string;
    navHome: string;
    navServices: string;
    navAbout: string;
    navContact: string;
    langButtonAria: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaBook: string;
    scrollPrompt: string;
    statusBadgeOpen: string;
    statusBadgeLunch: string;
    statusBadgeClosed: string;
  };
  bookingAdvisory: {
    todayClosedTitle: string;
    todayClosedBody: string;
    todayLunchTitle: string;
    todayLunchBody: string;
  };
  servicesSection: {
    heading: string;
    desc: string;
    reserveCta: string;
    questionBeforeBook: string;
    offeredCloudLabel: string;
    bookServiceBtn: string;
    bookServiceAria: (serviceName: string) => string;
  };
  serviceSelector: {
    legend: string;
    hint: string;
    intentBadge: string;
    intentAudit: string;
    intentTitle: string;
    intentDesc: string;
    intentSelected: string;
    intentSelect: string;
    tabAll: string;
    tabPms: string;
    tabUnderchassis: string;
    tabMajor: string;
    tabsAria: string;
    selectedNotice: string;
    showAll: string;
    selectedAria: string;
    bestFor: string;
    estPrefix: string;
  };
  slotPicker: {
    title: string;
    dateLabel: string;
    trafficTipTitle: string;
    trafficTipDesc: string;
    bayLockNotice: (serviceName: string, mins: number) => string;
    loadingSr: (date: string) => string;
    errorLoading: string;
    emptyNotice: string;
    slotAvailable: string;
    slotBooked: string;
    slotSelectedAria: string;
    slotAvailableAria: string;
    slotBookedAria: string;
  };
  vehicleForm: {
    customerLegend: string;
    customerHint: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    emailLabel: string;
    emailPlaceholder: string;
    vehicleLegend: string;
    makePickerLabel: string;
    makeLabel: string;
    makePlaceholder: string;
    modelLabel: string;
    modelPlaceholder: string;
    optionalToggle: string;
    plateLabel: string;
    platePlaceholder: string;
    yearLabel: string;
    odometerLabel: string;
    symptomsLabel: string;
    symptomsPlaceholder: string;
  };
  wizard: {
    brandSubtitle: string;
    stepPrefix: (current: number, total: number) => string;
    stepLabels: string[];
    upcomingWeekTitle: string;
    toggleCalendarHide: string;
    toggleCalendarShow: string;
    toggleCalendarRangeHint: string;
    toggleCalendarBrowseLabel: string;
    toggleCalendarHideLabel: string;
    quickShortcutLabel: string;
    quickChips: {
      today: string;
      tomorrow: string;
      saturday: string;
      nextWeek: string;
      nextMonth: string;
    };
    calendarTodayBtn: string;
    calendarTodayTitle: string;
    prevMonthAria: string;
    nextMonthAria: string;
    monthEnSuffix: (fil: string) => string;
    weekdays: { short: string; full: string }[];
    todayBadge: string;
    selectedDatePrefix: string;
    daysAheadTomorrow: string;
    daysAheadFormat: (days: number, months: number) => string;
    advanceNoticeTitle: (days: number) => string;
    advanceNoticeDesc: string;
    step2Title: string;
    step2Subtitle: string;
    step4Title: string;
    step4Subtitle: string;
    reviewServiceLabel: string;
    reviewScheduleLabel: string;
    reviewVehicleLabel: string;
    reviewOdometerLabel: string;
    reviewCustomerLabel: string;
    reviewTotalLabel: string;
    noAdvanceTitle: string;
    noAdvanceDesc: string;
    backBtn: string;
    nextBtn: string;
    confirmBtn: string;
    reservingBtn: string;
    validationService: string;
    validationSlot: string;
    validationContact: string;
    validationMake: string;
    submissionError: string;
    successBadge: string;
    successTitle: string;
    successSubtitle: (phone: string) => string;
    referenceCodeLabel: string;
    remindersTitle: string;
    reminders: string[];
    btnPrint: string;
    btnReset: string;
    btnClose: string;
  };
  modal: {
    closeBtn: string;
    closeAria: string;
    closeTitle: string;
    badge: string;
    title: string;
    subtitle: string;
  };
  whyChooseUs: {
    badge: string;
    title: string;
    subtitle: string;
    pillars: {
      badge: string;
      title: string;
      description: string;
      checklist: string[];
    }[];
  };
  location: {
    badge: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressNote: string;
    hoursLabel: string;
    hoursDaily: string;
    hoursSunday: string;
    phoneLabel: string;
    reassurance: string;
    quickBadge: string;
    quickTitle: string;
    quickDesc: string;
    quickCta: string;
    navHint: string;
    gmapsAria: string;
    wazeAria: string;
  };
  footer: {
    brandSubtitle: string;
    brandDesc: string;
    whyListAria: string;
    highlights: string[];
    servicesHeading: string;
    vehiclesHeading: string;
    vehiclesDesc: string;
    contactHeading: string;
    hoursText: string;
    addressText: string;
    paymentBadge: string;
    copyright: (year: number) => string;
    portalLogin: string;
    backToTop: string;
  };
  notFound: {
    badge: string;
    title: string;
    description: string;
    possibleReasonsTitle: string;
    reasons: string[];
    actionHome: string;
    actionBook: string;
    actionBack: string;
    needHelp: string;
    callKuyaMel: string;
  };
  dashboard: {
    dashboardTitle: string;
    dashboardSubtitle: string;
    liveDbBadge: string;
    liveDbTitle: string;
    demoDataBadge: string;
    demoDataTitle: string;
    statusSectionTitle: string;
    statusOpen: string;
    statusLunch: string;
    statusClosed: string;
    statusNoticeOpen: string;
    statusNoticeLunch: string;
    statusNoticeClosed: string;
    dayYesterday: string;
    dayToday: string;
    dayTomorrow: string;
    dayUpcoming: string;
    filterAll: string;
    filterQueue: string;
    filterInBay: string;
    filterCompleted: string;
    searchPlaceholder: string;
    appointmentsCount: (count: number, day: string) => string;
    bayLabel: string;
    plateLabel: string;
    customerLabel: string;
    vehicleLabel: string;
    serviceLabel: string;
    notesLabel: string;
    callAction: string;
    smsAction: string;
    acceptToBayAction: string;
    markCompletedAction: string;
    cancelAction: string;
    statusConfirmedBadge: string;
    statusInProgressBadge: string;
    statusCompletedBadge: string;
    statusCancelledBadge: string;
    noAppointmentsTitle: string;
    noAppointmentsDesc: string;
    loadingAppointments: string;
  };
}

export const DICTIONARY: Record<SupportedLanguage, TranslationsMap> = {
  EN: {
    common: {
      language: 'Language',
      theme: 'Theme',
      selectTheme: 'Select Theme',
      themeOptions: 'Theme options',
      themeAriaPrefix: 'Current theme: ',
      activeSelection: 'Active selection',
      contrastVerified: 'WCAG 2.2 AA Contrast Verified',
      copied: 'Copied!',
      copyAria: (phone) => `Copy phone number: ${phone}`,
      copiedAria: (phone) => `Copied phone number: ${phone}`,
      scrollToTopAria: 'Scroll to top of page',
      scrollToTopTitle: 'Scroll to top',
      loading: 'Loading...',
      optional: 'Optional',
      required: 'Required',
    },
    topbar: {
      helpText: 'Need quick automotive help or roadside advice?',
      roadsideText: 'Roadside Assistance & Direct Inquiries',
      statusOpen: 'Open Today',
      statusLunch: 'Lunch Break (Back at 1:00 PM)',
      statusClosed: 'Closed Today',
    },
    header: {
      brandSubtitle: 'Talyer & Maintenance Hub · Metro Manila',
      navHome: 'Home',
      navServices: 'Services',
      navAbout: 'About Us',
      navContact: 'Contact',
      langButtonAria: 'Select language (Current: English)',
    },
    hero: {
      title: 'Your Local Auto Repair Workshop',
      subtitle:
        'Our certified mechanics quickly diagnose and fix engine, brake, and flood issues using proper tools. First come first serve basis — dedicated 1-car garage.',
      ctaBook: 'Book an Appointment NOW!',
      scrollPrompt: 'Scroll to Explore',
      statusBadgeOpen: '🟢 Kuya Mel is IN the Workshop — Accepting Bookings',
      statusBadgeLunch: '🥪 Kuya Mel is on Lunch Break — Resumes 1:00 PM',
      statusBadgeClosed: '🛑 Workshop Closed Today — Advance Bookings Open',
    },
    bookingAdvisory: {
      todayClosedTitle: 'Workshop Closed for Today',
      todayClosedBody:
        'Kuya Mel is unavailable for remaining same-day slots today. Advance bookings starting tomorrow onwards remain open.',
      todayLunchTitle: 'Kuya Mel on Lunch Break',
      todayLunchBody:
        'Kuya Mel is taking a lunch break until 1:00 PM. Afternoon slots remain available.',
    },
    servicesSection: {
      heading: 'Automotive Services',
      desc: 'Our certified mechanics quickly diagnose and fix engine, brake, and suspension issues with transparent rates and zero hidden charges.',
      reserveCta: 'Book an Appointment NOW!',
      questionBeforeBook: 'Questions before booking?',
      offeredCloudLabel: 'Complete Services Offered:',
      bookServiceBtn: 'Book This Service',
      bookServiceAria: (serviceName) => `Book appointment for ${serviceName}`,
    },
    serviceSelector: {
      legend: 'Step 1: Select Your Service',
      hint: 'Tailored for road conditions—heavy traffic, rainy season, high ambient heat, and long provincial drives.',
      intentBadge: "Not Sure What's Wrong?",
      intentAudit: '~30 mins scan & visual audit',
      intentTitle: 'Start with Computer Scan & Health Check (OBD-II)',
      intentDesc: 'Scan Check Engine light and inspect underchassis to identify root causes before buying parts.',
      intentSelected: '✓ Selected',
      intentSelect: 'Select This',
      tabAll: 'All (14 Services)',
      tabPms: '🔧 PMS & Change Oil (3)',
      tabUnderchassis: '🛞 Brakes & Underchassis (4)',
      tabMajor: '⚡ Engine & Diagnostics (7)',
      tabsAria: 'Service Categories',
      selectedNotice: 'Selected service:',
      showAll: 'Show All',
      selectedAria: 'Selected',
      bestFor: 'Best for:',
      estPrefix: 'Est.',
    },
    slotPicker: {
      title: 'Available 1-Hour Time Slots',
      dateLabel: 'Date:',
      trafficTipTitle: 'Traffic Avoidance Tip:',
      trafficTipDesc: 'We recommend 8:00 AM – 10:00 AM slots to avoid midday heat and road rush hour.',
      bayLockNotice: (serviceName, mins) =>
        `Garage bay is reserved exclusively for ${serviceName} (~${mins} mins) — dedicated slot.`,
      loadingSr: (date) => `Loading available slots for ${date}...`,
      errorLoading: 'Unable to load available time slots for the selected date.',
      emptyNotice: 'All workshop slots for this day are fully booked. Please select another date.',
      slotAvailable: '● Available',
      slotBooked: 'Booked',
      slotSelectedAria: 'Selected time slot',
      slotAvailableAria: 'Available time slot',
      slotBookedAria: 'Booked, unavailable',
    },
    vehicleForm: {
      customerLegend: 'Customer Contact Information',
      customerHint: 'We will send booking confirmation and updates via SMS to this number.',
      nameLabel: 'Full Name / Nickname',
      namePlaceholder: 'e.g. John Doe',
      phoneLabel: 'Mobile Number',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@example.com',
      vehicleLegend: 'Vehicle Information',
      makePickerLabel: '1-Tap Choose Make:',
      makeLabel: 'Brand / Make',
      makePlaceholder: 'e.g. Toyota, Mitsubishi, Honda',
      modelLabel: 'Model / Variant',
      modelPlaceholder: 'e.g. Vios 1.3 XLE',
      optionalToggle: 'Optional: Add Plate No., Year, Odometer, or Symptoms',
      plateLabel: 'Plate / Conduction No.',
      platePlaceholder: 'e.g. ABC 1234',
      yearLabel: 'Model Year',
      odometerLabel: 'Odometer Mileage (km)',
      symptomsLabel: 'Vehicle Issues or Symptoms',
      symptomsPlaceholder: 'e.g. Unusual noise on bumps, weak aircon cooling, or flooded street exposure...',
    },
    wizard: {
      brandSubtitle: 'Certified Mechanic Care · Private 1-Car Garage',
      stepPrefix: (current, total) => `Step ${current} of ${total}`,
      stepLabels: ['1. Service', '2. Schedule', '3. Vehicle', '4. Review'],
      upcomingWeekTitle: 'Choose a Day this Week (Next 7 Days):',
      toggleCalendarHide: 'Hide full calendar',
      toggleCalendarShow: 'Need a date beyond this week?',
      toggleCalendarRangeHint: 'Up to 1 Year Ahead',
      toggleCalendarBrowseLabel: 'Browse Calendar',
      toggleCalendarHideLabel: 'Close',
      quickShortcutLabel: 'Quick Pick:',
      quickChips: {
        today: 'Today',
        tomorrow: 'Tomorrow',
        saturday: 'This Saturday',
        nextWeek: '+1 Week',
        nextMonth: '+1 Month',
      },
      calendarTodayBtn: 'Today',
      calendarTodayTitle: 'Jump to current month and day',
      prevMonthAria: 'Previous month',
      nextMonthAria: 'Next month',
      monthEnSuffix: () => '',
      weekdays: [
        { short: 'Sun', full: 'Sunday' },
        { short: 'Mon', full: 'Monday' },
        { short: 'Tue', full: 'Tuesday' },
        { short: 'Wed', full: 'Wednesday' },
        { short: 'Thu', full: 'Thursday' },
        { short: 'Fri', full: 'Friday' },
        { short: 'Sat', full: 'Saturday' },
      ],
      todayBadge: 'Today',
      selectedDatePrefix: 'Selected Date:',
      daysAheadTomorrow: 'Tomorrow',
      daysAheadFormat: (days, months) => `${days} days from today (${months} month${months > 1 ? 's' : ''})`,
      advanceNoticeTitle: (days) => `Advance Reservation (${days} days ahead)`,
      advanceNoticeDesc:
        'The garage bay is reserved exclusively for your vehicle. We will send an SMS reminder and parts re-verification 48 hours prior to your scheduled day.',
      step2Title: 'Step 2: Choose an Appointment Date (Up to 1 Year Ahead)',
      step2Subtitle:
        'Choose any date up to 365 days ahead. Time slots are locked to ensure zero wait times or double bookings.',
      step4Title: 'Step 4: Review Your Booking Details',
      step4Subtitle: 'Please review your reservation details before confirming your garage bay booking.',
      reviewServiceLabel: 'Service',
      reviewScheduleLabel: 'Schedule Window',
      reviewVehicleLabel: 'Vehicle',
      reviewOdometerLabel: 'Odometer Mileage',
      reviewCustomerLabel: 'Customer',
      reviewTotalLabel: 'Estimated Total',
      noAdvanceTitle: 'No Advance Payment or Credit Card Required',
      noAdvanceDesc:
        'Pay at the shop after your vehicle is inspected and road-tested. We accept GCash, Maya, Debit/Credit Card, and Cash.',
      backBtn: 'Back',
      nextBtn: 'Next Step',
      confirmBtn: 'Confirm Appointment',
      reservingBtn: 'Reserving Garage Bay...',
      validationService: 'Please select a service before continuing.',
      validationSlot: 'Please select an available 1-hour time slot.',
      validationContact: 'Please complete your Full Name and Mobile Number for confirmation and SMS updates.',
      validationMake: 'Please provide the Brand/Make of your vehicle (e.g. Toyota, Mitsubishi, Honda).',
      submissionError: 'Unable to record appointment. The time slot may have just been booked. Please pick another slot.',
      successBadge: 'Garage Bay Reserved · Confirmed',
      successTitle: 'Your Appointment is Confirmed!',
      successSubtitle: (phone) => `Confirmation details and reminders were sent via SMS to ${phone}.`,
      referenceCodeLabel: 'Booking Reference Code',
      remindersTitle: 'Reminders for your appointment day:',
      reminders: [
        'Please arrive 10–15 minutes early so your car can be brought right into the bay.',
        'Simply show your Booking Code or state your name at the front desk.',
        'Payment after inspection & road test: We accept GCash, Maya, Debit/Credit Cards, and Cash.',
      ],
      btnPrint: 'Print Receipt',
      btnReset: 'Book Another Vehicle',
      btnClose: 'Close',
    },
    modal: {
      closeBtn: 'Close',
      closeAria: 'Close booking window (Esc)',
      closeTitle: 'Close (Esc)',
      badge: 'Private 1-Car Garage',
      title: 'Choose Date and Time for Your Visit',
      subtitle: 'Only one car fits in our garage bay — when you book, 100% of the time and space is dedicated to you.',
    },
    whyChooseUs: {
      badge: 'Why Choose Us',
      title: 'Reliable Care for Every Journey',
      subtitle: 'Four pillars of honest, fast, and top-tier service for your family and vehicle.',
      pillars: [
        {
          badge: 'Transparent Pricing',
          title: 'Zero Hidden Fees & Pay After Work',
          description:
            'Clear breakdown of parts and labor upfront. No surprise fees or forced upgrades. Pay only at the shop after testing your vehicle.',
          checklist: ['Upfront quote before work begins', 'GCash, Maya, Card & Cash accepted', 'No advance deposit required'],
        },
        {
          badge: 'Master Technicians',
          title: 'Expert Mechanics & OBD-II Diagnostics',
          description:
            'Certified technicians specializing in Japanese and Asian car models (Toyota, Mitsubishi, Honda, Nissan, Isuzu, Hyundai, Suzuki). No guesswork.',
          checklist: ['Digital OBD-II computer health report', '15+ years hands-on repair experience', 'Detailed explanations of all replaced parts'],
        },
        {
          badge: 'First Come, First Served',
          title: 'First Come First Serve Basis',
          description:
            'First come, first serve basis for vehicle admission and service in our garage bay. Early arrivals are serviced first for fair, organized, and fast turnaround.',
          checklist: ['First arrival serviced first in garage', 'Fair and organized queue system', 'Fast turnaround and on-time vehicle release'],
        },
        {
          badge: 'Tropicalized Quality',
          title: 'Genuine OEM Parts & Extreme-Heat Fluids',
          description:
            'We use only 100% genuine fluids and filters proven to withstand tropical 35°C+ summer heat and bumper-to-bumper city traffic.',
          checklist: ['Extreme-heat rated synthetic motor oils', 'OEM fit oil, air, and cabin filters', 'Underchassis rust and water seal protection'],
        },
      ],
    },
    location: {
      badge: 'Easy Access · Waze & Google Maps Ready',
      title: 'Visit Our Workshop',
      subtitle:
        'Featuring an air-conditioned customer lounge with high-speed Wi-Fi and transparent glass view to watch your vehicle being serviced.',
      addressLabel: 'Address & Location',
      addressNote: '(Near Pacita Commercial Center, accessible via SLEX San Pedro or Susana Heights Exit)',
      hoursLabel: 'Operating Hours',
      hoursDaily: 'Monday to Saturday: 8:00 AM – 8:00 PM',
      hoursSunday: 'Sunday: Reserved for emergency fleet diagnostics',
      phoneLabel: "Kuya Mel's Direct Line",
      reassurance: 'Guaranteed zero queue-jumping with a confirmed online appointment.',
      quickBadge: 'Daily Drives or Long Trips',
      quickTitle: 'Need quick automotive advice before a trip?',
      quickDesc:
        'Call or text our chief mechanic before heading to Tagaytay, Baguio, or provincial routes. Free phone consultation.',
      quickCta: 'Book an Appointment NOW!',
      navHint: 'Open for turn-by-turn navigation:',
      gmapsAria: 'Open location in Google Maps (opens in new tab)',
      wazeAria: 'Open location in Waze (opens in new tab)',
    },
    footer: {
      brandSubtitle: 'Workshop & Maintenance Hub',
      brandDesc:
        'Honest automotive service for every driver. First come first serve basis with transparent pricing and master workmanship.',
      whyListAria: 'Our Trust Highlights',
      highlights: [
        'Transparent Pricing — Zero hidden fees',
        'Master Technicians — OBD-II scan diagnostics',
        'First Come First Serve Basis',
        'Genuine OEM Parts — Tropicalized fluids',
      ],
      servicesHeading: 'Services',
      vehiclesHeading: 'Vehicles Serviced',
      vehiclesDesc: 'Specialized in popular passenger and commercial fleet models:',
      contactHeading: 'Contact Us',
      hoursText: 'Monday–Saturday: 8:00 AM – 8:00 PM',
      addressText: '8 Narra St., Pacita Complex 1, San Pedro, Laguna',
      paymentBadge: '💳 GCash · Maya · Bank Transfer · Cash',
      copyright: (year) => `© ${year} Mel Gives Car Solution. All rights reserved. Built for Filipino drivers.`,
      portalLogin: 'Mechanic Portal Login',
      backToTop: 'Back to Top ↑',
    },
    notFound: {
      badge: '404 · Road Detour',
      title: 'Looks like you took a wrong turn!',
      description: 'The page or vehicle record you are looking for does not exist, has been moved, or the link has expired.',
      possibleReasonsTitle: 'What might have happened:',
      reasons: [
        'The web address was mistyped or incomplete',
        'The appointment schedule link has changed or expired',
        'The requested workshop service section is under routine maintenance',
      ],
      actionHome: 'Back to Workshop Home',
      actionBook: 'Book an Appointment',
      actionBack: 'Go to Previous Page',
      needHelp: 'Need immediate vehicle assistance or road guidance?',
      callKuyaMel: 'Call Kuya Mel directly at',
    },
    dashboard: {
      dashboardTitle: "Mel's Workshop Dashboard",
      dashboardSubtitle: 'Bay Schedule & Queue Control',
      liveDbBadge: 'Live DB',
      liveDbTitle: 'Connected directly to Supabase PostgreSQL',
      demoDataBadge: 'Demo Data',
      demoDataTitle: 'Operating with demonstration records',
      statusSectionTitle: '1-Tap Garage Status Control',
      statusOpen: '🟢 Open',
      statusLunch: '🥪 Lunch Break',
      statusClosed: '🛑 Closed for Today',
      statusNoticeOpen: 'Garage is currently accepting vehicles into bays.',
      statusNoticeLunch: 'Walk-ins temporarily paused for team lunch break. Reopening shortly.',
      statusNoticeClosed: 'Bays are closed for the day. Public booking is restricted to upcoming days.',
      dayYesterday: 'Yesterday',
      dayToday: '🟢 Today',
      dayTomorrow: 'Tomorrow',
      dayUpcoming: 'Upcoming',
      filterAll: 'All',
      filterQueue: 'Queue',
      filterInBay: 'In Bay',
      filterCompleted: 'Completed',
      searchPlaceholder: 'Search by plate number, customer name, vehicle, or tracking code...',
      appointmentsCount: (count, day) => `${count} appointment${count === 1 ? '' : 's'} for ${day}`,
      bayLabel: 'Bay',
      plateLabel: 'Plate',
      customerLabel: 'Customer',
      vehicleLabel: 'Vehicle',
      serviceLabel: 'Service',
      notesLabel: 'Notes',
      callAction: 'Call',
      smsAction: 'SMS',
      acceptToBayAction: 'Accept to Bay',
      markCompletedAction: 'Mark Completed',
      cancelAction: 'Cancel',
      statusConfirmedBadge: 'Confirmed',
      statusInProgressBadge: 'In Bay',
      statusCompletedBadge: 'Completed',
      statusCancelledBadge: 'Cancelled',
      noAppointmentsTitle: 'No scheduled appointments',
      noAppointmentsDesc: 'No bookings match the selected day and status filter.',
      loadingAppointments: 'Loading bay schedule...',
    },
  },
  TL: {
    common: {
      language: 'Wika',
      theme: 'Tema',
      selectTheme: 'Pumili ng Tema',
      themeOptions: 'Mga opsyon sa tema',
      themeAriaPrefix: 'Kasalukuyang tema: ',
      activeSelection: 'Aktibong seleksyon',
      contrastVerified: 'Beripikado sa WCAG 2.2 AA Contrast',
      copied: 'Na-kopya na!',
      copyAria: (phone) => `Kopyahin ang numero: ${phone}`,
      copiedAria: (phone) => `Na-kopya ang numero: ${phone}`,
      scrollToTopAria: 'Bumalik sa itaas ng pahina',
      scrollToTopTitle: 'Bumalik sa itaas',
      loading: 'Naglo-load...',
      optional: 'Opsyonal',
      required: 'Kailangan',
    },
    topbar: {
      helpText: 'Kailangan ng mabilisang tulong sa kotse o roadside advice?',
      roadsideText: 'Roadside Assistance at Direktang Tanong',
      statusOpen: 'Bukas Ngayon',
      statusLunch: 'Lunch Break (Balik 1:00 PM)',
      statusClosed: 'Sarado Ngayon',
    },
    header: {
      brandSubtitle: 'Talyer & Maintenance Hub · Metro Manila',
      navHome: 'Home',
      navServices: 'Services',
      navAbout: 'About Us',
      navContact: 'Contact',
      langButtonAria: 'Pumili ng wika (Kasalukuyan: Taglish)',
    },
    hero: {
      title: 'Maaasahang Gawa at PMS sa Metro Manila',
      subtitle:
        'Mabilisang pagsusuri at de-kalidad na gawa sa makina, preno, at pang-ilalim. First come first serve basis — walang singitan, walang kasabay sa garahe.',
      ctaBook: 'Magpa-schedule na kay Kuya Mel!',
      scrollPrompt: 'Mag-scroll Pababa',
      statusBadgeOpen: '🟢 Bukas ang Talyer ni Kuya Mel — Tumatanggap ng Booking',
      statusBadgeLunch: '🥪 Lunch Break si Kuya Mel — Balik 1:00 PM',
      statusBadgeClosed: '🛑 Sarado ang Talyer Ngayon — Advance Booking Pwede',
    },
    bookingAdvisory: {
      todayClosedTitle: 'Sarado ang Talyer Ngayong Araw',
      todayClosedBody:
        'Sarado muna si Kuya Mel para sa natitirang slots ngayong araw. Maaari pa ring mag-book para bukas at sa mga susunod na araw.',
      todayLunchTitle: 'Lunch Break si Kuya Mel',
      todayLunchBody:
        'Kasalukuyang nagla-lunch break si Kuya Mel hanggang 1:00 PM. Available pa rin ang mga pang-hapon na slot.',
    },
    servicesSection: {
      heading: 'Serbisyo sa Talyer',
      desc: 'Mabilisang pagsusuri at maayos na gawa sa makina, preno, at pang-ilalim gamit ang tamang kasangkapan at malinaw na presyo.',
      reserveCta: 'Magpa-schedule na kay Kuya Mel!',
      questionBeforeBook: 'Tanong bago mag-book?',
      offeredCloudLabel: 'Kumpletong Serbisyo:',
      bookServiceBtn: 'I-book ang Serbisyo',
      bookServiceAria: (serviceName) => `Magpa-schedule para sa ${serviceName}`,
    },
    serviceSelector: {
      legend: 'Hakbang 1: Piliin ang Serbisyo',
      hint: 'Angkop para sa kalsada sa Pilipinas—matinding traffic, tag-ulan at baha, init, at malayuang byahe.',
      intentBadge: 'Hindi Sigurado sa Sira?',
      intentAudit: '~30 mins scan at visual audit',
      intentTitle: 'Magsimula sa Computer Scan & Health Check (OBD-II)',
      intentDesc: 'I-scan ang Check Engine light at tignan ang ilalim para malaman ang totoong problema bago gumastos sa piyesa.',
      intentSelected: '✓ Napili Mo Na',
      intentSelect: 'Piliin Ito',
      tabAll: 'Lahat (14 na Serbisyo)',
      tabPms: '🔧 PMS & Change Oil (3)',
      tabUnderchassis: '🛞 Preno at Kalampag (4)',
      tabMajor: '⚡ Makina & Diagnostics (7)',
      tabsAria: 'Kategorya ng Serbisyo',
      selectedNotice: 'Napiling serbisyo:',
      showAll: 'Ipakita ang Lahat',
      selectedAria: 'Napili',
      bestFor: 'Angkop para sa:',
      estPrefix: 'Est.',
    },
    slotPicker: {
      title: 'Mga Bukas na Oras sa Garahe',
      dateLabel: 'Petsa:',
      trafficTipTitle: 'Tip para iwas-traffic:',
      trafficTipDesc: 'Inirerekomenda ang 8:00 AM – 10:00 AM slots para maiwasan ang tirik ng araw at rush hour sa kalsada.',
      bayLockNotice: (serviceName, mins) =>
        `Naka-lock ang bay para sa ${serviceName} (~${mins} mins) — solo ang slot.`,
      loadingSr: (date) => `Kinukuha ang mga bukas na slot para sa ${date}...`,
      errorLoading: 'Hindi ma-load ang mga bukas na oras para sa napiling araw.',
      emptyNotice: 'Puno na po ang lahat ng slots sa garahe para sa araw na ito. Mangyaring pumili ng ibang petsa.',
      slotAvailable: '● Bukas',
      slotBooked: 'Puno na',
      slotSelectedAria: 'Napiling time slot',
      slotAvailableAria: 'Bukas na time slot',
      slotBookedAria: 'Puno na, may naka-reserve na',
    },
    vehicleForm: {
      customerLegend: 'Impormasyon ng May-ari',
      customerHint: 'Magpapadala kami ng booking confirmation at update via SMS sa number na ito.',
      nameLabel: 'Pangalan o Palayaw',
      namePlaceholder: 'hal. Kuya Juan',
      phoneLabel: 'Mobile Number (09XX...)',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@example.com',
      vehicleLegend: 'Sasakyan',
      makePickerLabel: '1-Tap Pili ng Brand:',
      makeLabel: 'Brand o Make',
      makePlaceholder: 'hal. Toyota, Mitsubishi, Honda',
      modelLabel: 'Model o Variant',
      modelPlaceholder: 'hal. Vios 1.3 XLE',
      optionalToggle: 'Opsyonal: Dagdagan ng Plate No., Taon, Odometer, o Reklamo',
      plateLabel: 'Plate o Conduction No.',
      platePlaceholder: 'hal. ABC 1234',
      yearLabel: 'Model Year',
      odometerLabel: 'Odometer Mileage (km)',
      symptomsLabel: 'Napapansin sa Sasakyan o Reklamo',
      symptomsPlaceholder: 'Halimbawa: May kalampag sa lubak, mahina ang aircon, o naitawid sa baha...',
    },
    wizard: {
      brandSubtitle: 'Alagang Mekaniko · Pribadong 1-Car Garahe',
      stepPrefix: (current, total) => `Hakbang ${current} / ${total}`,
      stepLabels: ['1. Serbisyo', '2. Oras', '3. Kotse', '4. Kumpirma'],
      upcomingWeekTitle: 'Pumili ng Araw ngayong Linggo (Susunod na 7 Araw):',
      toggleCalendarHide: 'Itago ang buong kalendaryo',
      toggleCalendarShow: 'Kailangan ng petsa lampas ngayong linggo?',
      toggleCalendarRangeHint: 'Hanggang 1 Taon',
      toggleCalendarBrowseLabel: 'Buksan ang Kalendaryo',
      toggleCalendarHideLabel: 'Isara',
      quickShortcutLabel: 'Mabilisang Pili:',
      quickChips: {
        today: 'Ngayon',
        tomorrow: 'Bukas',
        saturday: 'Sa Sabado',
        nextWeek: '+1 Linggo',
        nextMonth: '+1 Buwan',
      },
      calendarTodayBtn: 'Ngayon',
      calendarTodayTitle: 'Tumalon pabalik sa kasalukuyang buwan at araw',
      prevMonthAria: 'Nakaraang buwan',
      nextMonthAria: 'Susunod na buwan',
      monthEnSuffix: (fil) => `(${fil})`,
      weekdays: [
        { short: 'Lin', full: 'Linggo' },
        { short: 'Lun', full: 'Lunes' },
        { short: 'Mar', full: 'Martes' },
        { short: 'Miy', full: 'Miyerkules' },
        { short: 'Huw', full: 'Huwebes' },
        { short: 'Biy', full: 'Biyernes' },
        { short: 'Sab', full: 'Sabado' },
      ],
      todayBadge: 'Ngayon',
      selectedDatePrefix: 'Napiling Petsa:',
      daysAheadTomorrow: 'Bukas',
      daysAheadFormat: (days, months) => `${days} araw mula ngayon (${months} buwan)`,
      advanceNoticeTitle: (days) => `Advance Reservation (${days} araw bago ang gawa)`,
      advanceNoticeDesc:
        'Naka-reserve na ang garahe bay para sa iyong kotse. Magpapadala kami ng SMS paalala at re-verification ng kailangang piyesa 48 oras bago ang inyong takdang araw.',
      step2Title: 'Hakbang 2: Piliin ang Araw ng Appointment (Hanggang 1 Taon)',
      step2Subtitle:
        'Pumili ng araw mula ngayon hanggang sa susunod na 365 na araw. Naka-lock ang oras upang matiyak na walang singitan sa talyer.',
      step4Title: 'Hakbang 4: Kumpirmahin ang Reserbasyon',
      step4Subtitle: 'Pakisuri ang mga detalye bago i-confirm ang inyong reservation sa garahe.',
      reviewServiceLabel: 'Serbisyo',
      reviewScheduleLabel: 'Araw at Oras',
      reviewVehicleLabel: 'Sasakyan',
      reviewOdometerLabel: 'Odometer Mileage',
      reviewCustomerLabel: 'May-ari',
      reviewTotalLabel: 'Tinatayang Halaga',
      noAdvanceTitle: 'Walang Advance Payment o Credit Card na Kailangan',
      noAdvanceDesc:
        'Bayad sa shop pagkatapos masuri at ma-test drive ang inyong sasakyan. Tumatanggap kami ng GCash, Maya, Debit/Credit Card, at Cash.',
      backBtn: 'Bumalik',
      nextBtn: 'Magpatuloy',
      confirmBtn: 'I-confirm ang Appointment',
      reservingBtn: 'Nire-reserve ang Garahe...',
      validationService: 'Pumili muna ng serbisyo bago magpatuloy.',
      validationSlot: 'Pumili ng oras ng inyong reservation.',
      validationContact: 'Pakikompleto ang Pangalan at Mobile Number para sa kumpirmasyon at SMS paalala.',
      validationMake: 'Pakilagay ang Brand/Make ng iyong sasakyan (hal. Toyota, Mitsubishi, Honda).',
      submissionError: 'Hindi nai-record ang appointment. Maaaring nakuha na ng iba ang oras. Pumili ng ibang slot.',
      successBadge: 'Naka-Reserve na ang Garahe · Confirmed',
      successTitle: 'Confirmed ang Inyong Appointment!',
      successSubtitle: (phone) => `Ipinadala na ang confirmation details at paalala via SMS sa ${phone}.`,
      referenceCodeLabel: 'Booking Reference Code',
      remindersTitle: 'Paalala para sa araw ng inyong appointment:',
      reminders: [
        'Dumating 10–15 minuto bago ang inyong oras upang maipasok agad sa garahe.',
        'Ipakita lamang ang Booking Code o sabihin ang inyong pangalan sa front desk.',
        'Bayad sa talyer pagkatapos ng gawa: Tumatanggap ng GCash, Maya, Debit/Credit Card, at Cash.',
      ],
      btnPrint: 'I-print ang Resibo',
      btnReset: 'Magpa-schedule ng Ibang Kotse',
      btnClose: 'Isara',
    },
    modal: {
      closeBtn: 'Isara',
      closeAria: 'Isara ang booking window (Esc)',
      closeTitle: 'Isara (Esc)',
      badge: 'Pribadong 1-Car Garahe',
      title: 'Pumili ng Araw at Oras ng Pagbisita',
      subtitle: 'Isang kotse lang ang kasya sa garahe — kapag naka-book ka, 100% solo mo ang oras at espasyo.',
    },
    whyChooseUs: {
      badge: 'Bakit Kami Pinagkakatiwalaan',
      title: 'Alagang Maaasahan sa Bawat Byahe',
      subtitle: 'Apat na haligi ng tapat, mabilis, at de-kalidad na serbisyo para sa iyong pamilya at sasakyan.',
      pillars: [
        {
          badge: 'Presyong Tapat',
          title: 'Walang Surprise Charges & Pay After Work',
          description:
            'Malinaw ang breakdown ng piyesa at labor bago simulan. Walang hidden fees o sapilitang upgrade. Bayaran lamang sa talyer pagkatapos ng test drive.',
          checklist: ['Upfront quote bago galawin ang sasakyan', 'GCash, Maya, at Cash accepted', 'Walang required advance deposit'],
        },
        {
          badge: 'Master Technicians',
          title: 'Dalubhasang Mekaniko & OBD-II Diagnostics',
          description:
            'Certified technicians na kabisado ang Japanese at Asian car models (Toyota, Mitsubishi, Honda, Nissan, Isuzu, Hyundai, Suzuki). Walang hula-hula.',
          checklist: ['Digital OBD-II scanner health report', '15+ taon ng aktwal na repair experience', 'Pina-paliwanag sa may-ari bawat papalitan'],
        },
        {
          badge: 'First Come, First Served',
          title: 'First Come First Serve Basis',
          description:
            'First come, first serve basis sa pagtanggap at pagseserbisyo sa mga sasakyan sa garahe. Unang dating, unang aasikasuhin para sa patas, maayos, at mabilis na turnover.',
          checklist: ['Unang dating, unang aasikasuhin sa garahe', 'Patas at organisadong queue ng serbisyo', 'Mabilis na turnover at on-time release'],
        },
        {
          badge: 'Tropicalized Quality',
          title: 'Genuine OEM Parts & Extreme-Heat Fluids',
          description:
            'Gumagamit lamang ng de-kalidad at 100% genuine fluids at filters na matibay sa tropical 35°C+ summer heat at bumper-to-bumper city traffic.',
          checklist: ['Extreme-heat rated synthetic motor oils', 'OEM fit oil, air, and cabin filters', 'Underchassis rust and water seal protection'],
        },
      ],
    },
    location: {
      badge: 'Madaling Puntahan · Waze & Google Maps Ready',
      title: 'Bisitahin ang Aming Talyer',
      subtitle:
        'May maluwag na customer lounge na may aircon, high-speed Wi-Fi, at transparent glass view kung saan puwede mong panoorin ang paggawa sa iyong sasakyan.',
      addressLabel: 'Address & Lokasyon',
      addressNote: '(Malapit sa Pacita Commercial Center, accessible via SLEX San Pedro o Susana Heights Exit)',
      hoursLabel: 'Oras ng Operasyon',
      hoursDaily: 'Lunes hanggang Sabado: 8:00 AM – 8:00 PM',
      hoursSunday: 'Linggo: Reserved for emergency fleet diagnostics',
      phoneLabel: 'Direktang Linya kay Kuya Mel',
      reassurance: 'Garantisadong walang singitan kapag may confirmed online appointment.',
      quickBadge: 'Pang-Araw-Araw o Bago Mag-Byahe',
      quickTitle: 'Kailangan ng agarang payo bago bumyahe?',
      quickDesc:
        'Tumawag o mag-text sa aming chief mechanic bago umalis para sa Tagaytay, Baguio, o Bicol. Libreng konsultasyon sa telepono.',
      quickCta: 'Magpa-schedule na kay Kuya Mel!',
      navHint: 'Buksan para sa turn-by-turn navigation:',
      gmapsAria: 'Buksan ang lokasyon sa Google Maps (bubukas sa bagong tab)',
      wazeAria: 'Buksan ang lokasyon sa Waze (bubukas sa bagong tab)',
    },
    footer: {
      brandSubtitle: 'Talyer & Maintenance Hub',
      brandDesc:
        'Tapat na serbisyo para sa bawat motorista. First come first serve basis na may malinaw na presyo at de-kalidad na gawa.',
      whyListAria: 'Bakit Kami Pinagkakatiwalaan highlights',
      highlights: [
        'Presyong Tapat — Walang hidden fees',
        'Dalubhasang Mekaniko — OBD-II scan',
        'First Come First Serve Basis',
        'Genuine OEM Parts — Tropicalized fluids',
      ],
      servicesHeading: 'Mga Serbisyo',
      vehiclesHeading: 'Sasakyang Kinukumpuni',
      vehiclesDesc: 'Specialized sa popular passenger and commercial fleet models:',
      contactHeading: 'Makipag-ugnayan',
      hoursText: 'Lunes–Sabado: 8:00 AM – 8:00 PM',
      addressText: '8 Narra St., Pacita Complex 1, San Pedro, Laguna',
      paymentBadge: '💳 GCash · Maya · Bank Transfer · Cash',
      copyright: (year) => `© ${year} Mel Gives Car Solution. Reserbado ang lahat ng karapatan. Ginawa para sa motoristang Pilipino.`,
      portalLogin: 'Mechanic Portal Login',
      backToTop: 'Bumalik sa Taas ↑',
    },
    notFound: {
      badge: '404 · Nagkamali ng Ruta',
      title: 'Mukhang naligaw ka ng daan, ka-byahe!',
      description: 'Hindi matagpuan ang pahina o talaan ng sasakyan na hinahanap mo. Maaaring nailipat, binago, o expired na ang link.',
      possibleReasonsTitle: 'Bakit ito nangyari:',
      reasons: [
        'Maling web address o may typographical error sa link',
        'Nailipat o napaso na ang link ng appointment schedule',
        'Kasalukuyang inaayos ang naturang seksyon ng talyer',
      ],
      actionHome: 'Bumalik sa Homepage',
      actionBook: 'Magpa-Schedule ng Serbisyo',
      actionBack: 'Bumalik sa Nakaraang Pahina',
      needHelp: 'Kailangan ng agarang payo para sa iyong sasakyan?',
      callKuyaMel: 'Tawagan si Kuya Mel sa',
    },
    dashboard: {
      dashboardTitle: "Mel's Workshop Dashboard",
      dashboardSubtitle: 'Bay Schedule & Queue Control',
      liveDbBadge: 'Live DB',
      liveDbTitle: 'Direktang konektado sa Supabase PostgreSQL',
      demoDataBadge: 'Demo Data',
      demoDataTitle: 'Gumagana gamit ang demonstration records',
      statusSectionTitle: '1-Tap Garage Status Control',
      statusOpen: '🟢 Bukas (Open)',
      statusLunch: '🥪 Lunch Break',
      statusClosed: '🛑 Sarado Muna',
      statusNoticeOpen: 'Kasalukuyang bukas ang talyer at handang tumanggap ng mga sasakyan sa bay.',
      statusNoticeLunch: 'Pansamantalang nakabitin ang mga walk-in para sa lunch break ng mga mekaniko. Magbubukas ulit mamayang 1:00 PM.',
      statusNoticeClosed: 'Sarado na ang mga bay ngayong araw. Naka-lock ang public booking para sa mga susunod na araw.',
      dayYesterday: 'Kahapon',
      dayToday: '🟢 Ngayon (Today)',
      dayTomorrow: 'Bukas (Tomorrow)',
      dayUpcoming: 'Susunod (Upcoming)',
      filterAll: 'Lahat (All)',
      filterQueue: 'Papasok (Queue)',
      filterInBay: 'Nasa Garahe',
      filterCompleted: 'Tapos Na',
      searchPlaceholder: 'Maghanap ayon sa plaka, customer, sasakyan, o tracking code...',
      appointmentsCount: (count, day) => `${count} appointment(s) para sa ${day}`,
      bayLabel: 'Bay',
      plateLabel: 'Plaka',
      customerLabel: 'Customer',
      vehicleLabel: 'Sasakyan',
      serviceLabel: 'Serbisyo',
      notesLabel: 'Paalala',
      callAction: 'Tawagan',
      smsAction: 'SMS',
      acceptToBayAction: 'Tanggapin sa Bay',
      markCompletedAction: 'Markahang Tapos',
      cancelAction: 'I-kansela',
      statusConfirmedBadge: 'Kumpirmado',
      statusInProgressBadge: 'Nasa Bay',
      statusCompletedBadge: 'Tapos Na',
      statusCancelledBadge: 'Kanselado',
      noAppointmentsTitle: 'Walang naka-iskedyul na booking',
      noAppointmentsDesc: 'Walang tugmang booking para sa napiling araw at filter.',
      loadingAppointments: 'Kinukuha ang iskedyul ng mga bay...',
    },
  },
};
