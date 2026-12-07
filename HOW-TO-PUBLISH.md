# How to publish the Creative Candy website

You need about 30 minutes, a computer with **Google Chrome** or **Microsoft Edge**, and your email inbox. No coding.

How it works: you put the website files on **GitHub** (free storage for website files), then **Netlify** (free hosting) turns them into a live website. Afterwards, whenever you change a file on GitHub, Netlify updates the live site within a minute or two.

---

## Part 1: Unzip the files

1. Download **creative-candy-website.zip**.
2. Unzip it:
   - **Windows**: right-click the zip → **Extract All…** → **Extract**.
   - **Mac**: double-click the zip.
3. Open the new folder. Inside you should see, among others, `package.json`, `netlify.toml`, `README.md` and the folders `public` and `src`.

   If you only see **one** folder, open it until these files are visible. That's the folder you'll use.

---

## Part 2: Put the files on GitHub

1. Go to **github.com** and click **Sign up** (skip this if you already have an account). Confirm your email when GitHub asks.
2. Once signed in, click the **+** at the top right → **New repository**.
3. Fill in:
   - **Repository name**: `creative-candy-website`
   - Choose **Private**.
   - Leave **Add a README file** unticked, and leave the other options as they are.
4. Click **Create repository**.
5. On the next page, find the line *"…or create a new file or **uploading an existing file**"* and click **uploading an existing file**.
6. In your file window (from Part 1), open the folder and **select everything inside it**:
   - Windows: Ctrl + A
   - Mac: Cmd + A
7. **Drag** the selection onto the GitHub page and drop it in the box.
   - Drag the files and folders **inside** the folder, not the folder itself and not the zip.
8. Wait until GitHub lists all the files. It can take a minute.
9. Scroll down and click the green **Commit changes** button.
10. **Check:** on the repository's main page you should now see `package.json`, `netlify.toml`, `public`, `src` and the others listed directly.
    - If you see only one folder instead, the files went in one level too deep. Delete the repository (**Settings** → scroll to the bottom → **Delete this repository**) and repeat Part 2, dragging the contents of that folder.

---

## Part 3: Publish with Netlify

1. Go to **netlify.com** → **Sign up** → choose **Sign up with GitHub**, and allow access.
2. Click **Add new project**. Older screens say **Add new site**, and Netlify sometimes calls projects "sites"; they're the same thing.
3. Choose **Import an existing project** → **GitHub**.
4. When asked, allow Netlify to see your repositories. If it asks which ones, choose **Only select repositories** → `creative-candy-website` → **Install** (or **Save**).
5. Click **creative-candy-website** in the list.
6. Check the settings Netlify shows. They're filled in for you, so **don't change them**:
   - **Branch to deploy**: `main`
   - **Base directory**: empty
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
7. Click **Deploy** (it may say **Deploy creative-candy-website**).
8. Wait 1–3 minutes until it says **Published**. Your site now has a temporary address ending in **.netlify.app**. Click it to have a look.

---

## Part 4: Give the site a proper name

1. In Netlify, open your project and go to **Project configuration** (or **Site configuration**) → **General** → **Change project name** (or **Change site name**).
2. Type a name, for example `creativecandy`. Your address becomes `https://creativecandy.netlify.app`. If the name is taken, try another.
3. Click **Save**.

Don't skip Part 6: the site needs one more publish so every page uses the new address.

---

## Part 5: Turn on the contact form

1. In your project's menu, click **Forms**.
2. Click **Enable form detection**.

---

## Part 6: Publish once more

1. In the menu, click **Deploys**.
2. Click **Trigger deploy** → **Deploy project** (or **Deploy site**).
3. Wait until it says **Published**.

This picks up both the new name and the contact form.

---

## Part 7: Get contact form messages by email

1. Go to **Project configuration** → **Notifications** → **Emails and webhooks**.
2. Under **Form submission notifications**, click **Add notification** → **Email notification**.
3. Set:
   - **Event to listen for**: New form submission
   - **Email to notify**: `jacques.creative365@gmail.com`
   - **Form**: `contact`
4. Click **Save**.

If **contact** isn't in the list, Part 6 hasn't finished yet. Wait for **Published** and try again.

---

## Part 8: Test it

1. Open your site and go to **Contact**.
2. Fill in the form with a real-looking message (Netlify's spam filter catches obvious tests like "test test") and click **Send it**.
3. You should land on a "Got it. Thanks." page.
4. In Netlify, go to **Forms** → **contact**: your message should be there.
5. Check your email, including the spam folder. Mark the first one **Not spam** so future messages reach your inbox.

---

## Before you tell people about it

Some text is still a placeholder until you fill it in:

- **South Africa page**: the prices say `R[your rate]`. Edit `src/content/pages/south-africa.md`.
- **Case studies**: the four projects in `src/content/work/` have one-line descriptions but no write-ups or images yet.
- Optional: your headshot and your LinkedIn link (see `README.md`).

---

## Changing text later

1. On GitHub, open your repository and go into `src` → `content` → the file you want, e.g. `pages` → `south-africa.md`.
2. Click the **pencil** icon (Edit this file).
3. Change the words. Leave the `---` lines, the field names before the colons, and the indentation as they are.
4. Click **Commit changes…** → **Commit changes**.
5. Netlify publishes the update by itself within a couple of minutes. You can watch progress under **Deploys**.

If a publish **fails**, the live site keeps showing the previous version, so nothing breaks for visitors. Open the failed deploy in Netlify, scroll to the red lines, and undo your last edit on GitHub. A missing quote mark or colon is the usual cause.

---

## Using your own domain (optional, later)

1. In Netlify: **Domain management** → **Add a domain** → enter your domain (for example `creativecandy.studio`) and follow the steps. They tell you exactly which settings to copy into the company you bought the domain from.
2. When Netlify shows the domain as active, go to **Deploys** → **Trigger deploy** → **Deploy project** once, so every page uses the new address.
