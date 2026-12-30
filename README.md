# Aidan Chan — Tutoring

A single static page for private science tutoring and academic coaching. It works with plain HTML, CSS and JavaScript. Visitors can schedule a free 20-minute consultation through Google Calendar or request one by email. There is no build step or booking backend.

## Edit the website without code

1. In Finder, open the `_editor` folder and double-click **Open Editor.command**. Leave its Terminal window open while you edit. The [local editor](http://127.0.0.1:8078/) runs on this Mac using Python 3 with no packages to install.
2. Pick a section in the sidebar or click text in the live preview. In a smaller window, use the section menu at the top. On narrow screens, switch between **Preview** and **Edit**.
3. Type in the fields. Use the monitor, phone, theme and expand buttons to check the layout. The preview contains the real Google Calendar schedule. Completing a booking there reserves a real appointment.
4. Select **Save changes** or press Command+S. **View saved site** opens the [saved page](http://127.0.0.1:8078/index.html). Refresh any other open website tabs to see changes.
5. To stop an editor you started, press Control+C in its Terminal window. Reopen the launcher when you want to edit again.

Saving updates `index.html` and, if needed, `assets/editor-portrait.jpg` on disk. It does **not** commit, push or publish. The public site stays static and works without the editor.

| Section | What you can change |
| --- | --- |
| Introduction | Choose a JPEG, PNG or WebP photo. Adjust zoom and position, click **Use photo**, then edit the image description. The editor saves an 800 × 800 JPEG and leaves the original untouched. **Remove** restores the monogram. You can also edit the headline, introduction and button text. |
| About me | Edit the biography. Press Return to start a new paragraph. |
| Services | Edit the two services, then add, remove or reorder subjects and coaching topics. |
| Experience | Open a role to change its title, organization, dates and description. **Add experience** creates another role. Use the arrows to move it. Removing all roles hides the section and its navigation link. |
| Rates | Change the hourly price, consultation length and session descriptions. Clear the availability text to hide the in-person note. |
| Booking | Update the schedule links, booking instructions and email subject. Changing the length under Rates updates the website copy. Set the actual duration separately in Google Calendar. |
| Header & footer | Change the name, navigation labels, footer, email and LinkedIn profile URL. The same email address is used for booking. Leave LinkedIn blank to hide the link. |
| Search & sharing | Set the page title, descriptions and optional public URLs for the website and approved sharing image. |

### Undo and backups

Use the undo and redo arrows for individual changes before saving. **Discard** restores the last saved version. Unsaved edits live in the current tab. If the site changes on disk during editing, the editor blocks the save. Copy your unsaved text before reloading.

Git ignores the entire `_editor/` directory. Keep a separate local backup of the editor if you want to transfer it to another computer. A fresh clone will include only the tracked website and documentation.

Each save keeps the preceding HTML and any editor-managed portrait in a timestamped folder under `_editor/.history/`. In Finder, press Command+Shift+period to see hidden folders. To restore a backup, close the editor, copy its `index.html` to the project root and its portrait, if present, into `assets/`. Reopen the editor. This folder is ignored by Git and may contain past photos. Keep it private.

For a terminal launch, run `python3 _editor/server.py --open` from the project folder. The editor listens only on `127.0.0.1` and serves a fixed set of files. Open the editor through its launcher or its local address, not by opening the editor HTML file directly.

## Preview locally

Open `index.html` directly, or run this command in the project folder with Python 3 installed.

```sh
python3 -m http.server 8077 --bind 127.0.0.1
```

Visit [the local preview](http://127.0.0.1:8077/). Use the server for testing theme persistence and the calendar. Press Control+C in the server terminal to stop it. If port 8077 is already in use by the preview, just visit the link.

## Manual editing reference

The page text is in [index.html](index.html). Search for the following markers.

| Change | Where to edit |
| --- | --- |
| Introduction | `class="intro"` |
| Biography | `id="about"` |
| Subjects and coaching | `id="services"` contains two lists with `class="topics"`. Use one `<li>` per item. |
| Teaching experience | `class="timeline"` contains one `<li>…</li>` per role. Copy, edit, remove or reorder entire entries. |
| Online price and session format | `id="rates"` contains the price, consultation and Bay Area wording. |
| Contact email | Replace every occurrence of `aidanchandds@gmail.com` in this file. Keep the booking link’s subject text. |
| Search and sharing | Edit the title, description and Open Graph tags in `<head>`. |

To show a date range, insert a paragraph directly after the organization within the relevant timeline entry. Omit it while dates are unknown.

```html
<p class="dates">Start month and year – End month and year</p>
```

[styles.css](styles.css) contains the color settings and responsive layouts. The theme follows the device until the visitor makes a choice. The page saves only that choice in local storage under `aidan-tutoring-theme`. Navigation and email still work if JavaScript is disabled.

### Add a photo manually

1. For compatibility with the editor preview, export a square, compressed JPEG, ideally 800 × 800 pixels, with location metadata removed. Save it as `assets/editor-portrait.jpg`.
2. Find the comment beginning `Profile photo` in `index.html`. Replace the entire `<div class="portrait monogram" …>…</div>` with this element.

   ```html
   <img class="portrait" src="assets/editor-portrait.jpg" width="800" height="800"
        alt="Aidan Chan, science tutor and academic coach">
   ```

3. Match the file name and dimensions to the actual image. Check the crop on desktop and mobile. The reserved square keeps the text in place while the image loads.

Once the public site address is known, add `og:url` in the head using the full HTTPS address. For a photo preview, add `og:image` with the full HTTPS URL of an approved image and `og:image:alt` with a description. Leave these image tags out until the image is approved.

### Update Google Calendar manually

The booking section in [index.html](index.html) embeds the public **Free Tutoring Consultation** schedule. Google hosts the booking interface and handles appointment details. Visitors can also open the schedule in a new tab or email Aidan.

To switch schedules, find `id="book"` and update both URLs.

1. Set the iframe’s `src` to the URL from Google Calendar’s **Inline booking page** embed. Keep the embed query string, including `?gv=true`.
2. Set the `href` on `id="booking-link"` to the public booking page URL. The current link uses the same schedule address without the embed query string. See [Google’s sharing instructions](https://support.google.com/calendar/answer/10733297?hl=en).
3. If the duration changes, update the duration in the page metadata, introduction, rates, booking copy, iframe title and email subject. Check the schedule and direct link in a signed-out browser on desktop and mobile.

## Deploy to GitHub Pages after approval

1. Review the content, contact address, photo choice and consultation flow. Leave the site local until Aidan approves publication.
2. In a GitHub repository, put `index.html`, `styles.css`, `script.js` and the entire `assets/` folder at the root of the `main` branch. The README is optional. Exclude `_editor/` from published files and keep local backup files private.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/(root)**, then save. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. Visit the published URL shown by GitHub. Check both themes, all five navigation links, the consultation button, email links, images and any connected scheduler on a phone and a desktop. Verify the social preview once its public URLs are configured.

Changes pushed to the selected publishing branch will update the live site.
