# platsa. - Digital parkeringshantering för BRF

Platsa is a web application developed as a graduation project for the FED25 programme. It is designed to help housing associations (BRFs) manage their parking spaces and residents in one central place, replacing manual processes and spreadsheets.

### Live Site: https://platsa-brf.vercel.app/

<p align="center">
  <img src="public/platsa_desktop.png" width="450" />
  <img src="public/platsa_mobile.png" width="150" />
</p>

## ✨ Features

- **Dashboard:** Overview of parking spaces, including occupied, available and total spaces, with availability broken down by area.
- **Parking spaces:** View, add, edit and manage parking spaces. Assign spaces to residents, update their status and remove spaces when needed.
- **Residents:** Add, edit, search and manage residents, including their apartment numbers and assigned parking spaces.
- **Search and filters:** Find parking spaces and residents using search fields and filters.
- **Responsive design:** Separate layouts for desktop and mobile devices.
- **Authentication:** Administrator login to access the application.

## 🛠 Technologies

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase (database and authentication)
- Font Awesome

## 🧠 Database

Platsa uses Supabase to store and manage data. The main database tables are:

- `parking_spaces` – stores parking space information, including space numbers, areas, status and resident assignments.
- `residents` – stores resident information, including names and apartment numbers.

The application uses Supabase Authentication for administrator login.

## Project Structure

<p align="center">
  <img src="public/platsa-diagram.png" width="700" />
</p>

*Diagram created with GitDiagram*

## 🎯 Project scope

This version focuses on the core functionality needed to manage residents and parking spaces within a housing association. Features such as waiting lists, resident accounts, payment management and support for multiple housing associations are possible areas for future development.

### Grateful for any feedback or suggestions! Thank you! 🙏