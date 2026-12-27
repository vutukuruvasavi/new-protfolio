# Vasavi Vutukuru - Portfolio

HTML, CSS, JavaScript + Node.js/Express + MySQL, set up for Vercel.

## 1. Add your images
Put these two files in `public/images/` (names are case-sensitive):
- `background.png` - top section background
- `about.png` - your photo (square crop looks best)

## 2. Run on your computer (Node 22)
    npm install
    npm start
Open http://localhost:3000

## 3. Deploy to Vercel
1. Create an empty GitHub repository, e.g. `portfolio`.
2. In this folder:

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/vutukuruvasavi/portfolio.git
       git push -u origin main

3. On vercel.com choose Add New > Project, import the repository and click Deploy.

## 4. Connect MySQL
1. Create a free TiDB Cloud Starter instance (MySQL compatible). Click Connect and generate a password.
2. Build this connection string from the values shown:

       mysql://USER:PASSWORD@HOST:4000/portfolio

3. Create the database and tables (PowerShell):

       $env:DATABASE_URL="your-connection-string"; npm.cmd run seed

4. In Vercel, add `DATABASE_URL` under Settings > Environment Variables, then redeploy.

For MySQL on your own computer use mysql://root:PASSWORD@localhost:3306/portfolio

Contact form messages are stored in the `messages` table. Read them with a SQL editor:

    SELECT * FROM messages ORDER BY created_at DESC;

To change projects, edit `db/projects.json`, run the seed again and push.
