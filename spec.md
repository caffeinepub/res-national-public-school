# RES. NATIONAL PUBLIC SCHOOL – Website Update

## Current State
The website already has 15+ sections: Navbar, HeroSlider, NoticeTicker, FeaturesSection, AboutSection, WhyChooseUs, StatsSection, NoticeBoard, GallerySection, EventsSection, AdmissionForm, Testimonials, PrincipalMessage, Footer, FloatingWhatsApp.

## Requested Changes (Diff)

### Add
- Director's Message section with photo of Mr. Mukesh Kaushik (replacing old Principal section)
- "Student Corner" and "Downloads" nav links
- "Admissions Open 2026–27" badge and "GAYA JEE No.1 School" highlight in Hero

### Modify
- Navbar: Update links to Home, About, Student Corner, Admissions, Downloads, Gallery, Contact
- Hero: Subheading → "Start Your Child's Bright Future Today"; Buttons → "Apply for Admission" and "Contact Now"; add badge "Admissions Open 2026–27"
- FeaturesSection: Change to 01 Scholarship Facility, 02 Skilled Lecturers, 03 Library Facility, 04 Affordable Fees
- StatsSection: 15+ Classes, 650+ Students, 30+ Teachers, 8+ Achievements
- PrincipalMessage → DirectorMessage: Rename section, show Mr. Mukesh Kaushik's photo, updated message content

### Remove
- Old principal reference (Mr. Rajesh Kumar Singh)

## Implementation Plan
1. Update Navbar component with new menu items
2. Update HeroSlider with new subheading, badge, and button labels
3. Update FeaturesSection with 4 new features
4. Update StatsSection with correct stats
5. Replace PrincipalMessage with DirectorMessage using generated director photo
6. Update App.tsx to use DirectorMessage component
