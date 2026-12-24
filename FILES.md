# Where is everything?

## Screens (what you see)

| Address | File | What it does |
| --- | --- | --- |
| `/` | `screens/DoctorList.js` | list of doctors |
| `/doctors/:id` | `screens/DoctorDetails.js` | one doctor and the booking form |
| `/login` | `screens/Login.js` | login form |
| `/register` | `screens/Register.js` | create account form |
| `/patient` | `screens/PatientOverview.js` | patient numbers |
| `/patient/appointments` | `screens/PatientAppointments.js` | pay, edit and cancel bookings |
| `/patient/checkout` | `screens/PatientCheckout.js` | pretend card payment page |
| `/patient/payment-success` | `screens/PatientPaymentSuccess.js` | checks the payment |
| `/doctor` | `screens/DoctorOverview.js` | doctor numbers |
| `/doctor/appointments` | `screens/DoctorAppointments.js` | confirm, decline, complete |
| `/doctor/profile` | `screens/DoctorProfile.js` | doctor profile form |
| `/admin` | `screens/AdminOverview.js` | system numbers |
| `/admin/users` | `screens/AdminUsers.js` | change role, block users |
| `/admin/payments` | `screens/AdminPayments.js` | all payments |

## Shared pieces

| File | What it does |
| --- | --- |
| `components/Navbar.js` | top bar |
| `components/PrivateDashboard.js` | blocks visitors who are not allowed, shows the side menu |
| `components/StatsCards.js` | number cards and bar chart |
| `components/StatusBadge.js` | coloured status label |
| `components/Message.js` | loading, empty, error and success box |
| `components/GoogleButton.js` | Sign in with Google |
| `lib/api.js` | the one function that calls the server |
| `lib/photo.js` | picks a demo portrait for a doctor |
| `public/` | demo pictures (drawings, not real people) |
| `lib/auth.js` | save, read and remove the login |
| `app/layout.js` | frame around every page |
| `app/globals.css` | all the styling (Tailwind CSS) |

The `page.js` files inside `app/` only connect an address to a screen, because Next.js needs that file name. The `layout.js` files inside `app/patient`, `app/doctor` and `app/admin` hold each role menu.
