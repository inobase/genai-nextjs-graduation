# Student Graduation Check & Countdown App

A modern, fast, and secure web application built with **Next.js 14+ (App Router)** to handle student graduation announcements. 

It features a configurable countdown timer to the exact announcement date, and a secure search page for students to check their graduation status using their **NISN** and **Date of Birth**. The application ensures sensitive student data is never sent directly to the client browser by utilizing Next.js Server Actions.

## Features
- 🕒 **Real-Time Countdown**: Customisable countdown timer to the graduation announcement date and time.
- 🔒 **Secure Server-Side Search**: Student data is kept strictly on the server and is filtered securely using Next.js Server Actions.
- 🎨 **Modern UI**: Built with Tailwind CSS and shadcn/ui for a premium, responsive user experience.
- ⚙️ **Easily Customisable**: A single configuration file (`lib/config.ts`) allows administrators to change school name, logos, colours, target dates, and security PINs.
- 🛡️ **Privacy Focused**: Student JSON data is strictly excluded from version control via `.gitignore`.

## Local Installation

1. **Clone the repository** (if applicable) and navigate to the project directory:
   ```bash
   cd genai-nextjs-graduation
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Provide the Student Data**:
   Create a file named `students.json` inside the `data/` directory at the root of your project:
   ```bash
   mkdir data
   touch data/students.json
   ```
   Add your student data array inside `data/students.json` following this exact format:
   ```json
   [
     {
      "no": 1,
      "nama_lengkap": "ALFINA DAMAYANTI",
      "nis": 1952,
      "jk": "P",
      "nisn": "0089667981",
      "tempat_lahir": "JAKARTA",
      "tanggal_lahir": "2008-01-10",
      "agama": "Islam",
      "status": "Lulus"
     }
   ]
   ```
   *(Note: This file is already configured to be ignored by Git so your data remains private).*

4. **(Optional) Add a School Logo**:
   Place your logo at `public/images/logo-sekolah.png`. If a logo is not found, a default school icon will be shown.

5. **Configure the App**:
   Edit `src/lib/config.ts` to set your school name, target announcement date, and other preferences.

6. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customisation (`src/lib/config.ts`)

The `APP_CONFIG` object controls the main variables of the app:
- `schoolName`: Displayed on the homepage.
- `targetDate`: The exact date and time the countdown will end.
- `logoPath`: Relative path to your logo inside the `/public` folder.
- `primaryColor` & `accentColor`: Tailwind colour references for UI elements.
- `requirePin`: Set to `true` to demand a PIN before a student can view their full detail modal.
- `detailPin`: The PIN required if `requirePin` is enabled.

## Deployment to Vercel

Because `data/students.json` is ignored by Git, it won't be uploaded to Vercel automatically when you push your code. To deploy securely, follow these steps:

**Method 1: Environment Variable (Recommended for smaller datasets)**
1. In Vercel, go to your Project Settings > Environment Variables.
2. Create a new variable named `STUDENTS_JSON`.
3. Paste the **entire content** of your `students.json` file into the value field.
4. Deploy your application. The `getStudents()` function in `src/lib/data.ts` is already written to fallback to `process.env.STUDENTS_JSON` if present.

**Method 2: Vercel Blob / Edge Config (For larger datasets)**
If your JSON is too large for an Environment Variable (typically limited to 4KB), you can upload `students.json` to Vercel Blob Storage or Vercel Edge Config. 
- You will need to modify the `getStudents()` function in `src/lib/data.ts` to fetch the data from the Blob URL instead of reading the local filesystem.

## License

MIT License.
