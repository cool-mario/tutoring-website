# Aidan Chan — Tutoring

A single static page for private science tutoring and academic coaching. It works with plain HTML, CSS and JavaScript. The default version uses the AC illustration and accepts consultation requests by email. There is no build step or booking backend.

## Preview locally

Open `index.html` directly, or run this command in the project folder with Python 3 installed.

```sh
python3 -m http.server 8077 --bind 127.0.0.1
```

Visit [the local preview](http://127.0.0.1:8077/). Use the server for testing theme persistence and the calendar. Press Control+C in the server terminal to stop it. If port 8077 is already in use by the preview, just visit the link.

## Edit the content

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

## Update Aidan’s photo

In the local editor, open **Introduction → Edit crop**. Drag the photo or use the sliders to frame it. **Reset** shows the widest square. Choose **Use photo** to preview the result, then **Save changes**. Use **Change photo** to select a different JPEG, PNG or WebP file.

The site uses the 800 × 800 JPEG at `assets/editor-portrait.jpg`. The editor keeps the wider image and framing in the Git-ignored `_editor/.portraits/` folder. Keep this folder on your Mac for future adjustments. On a fresh clone, select the original photo again to zoom out beyond the saved square.

Without the editor, replace the JPEG with a square, compressed photo stripped of location metadata. Update the `alt` text on `img.portrait` in `index.html` as needed. Check the result on desktop and mobile.

## Preview a shared link

Open **Search & sharing** in the [local editor](http://127.0.0.1:8078/#search). Edit the shared title and description and switch between desktop and phone sizes. The sample shows how the pieces fit together. Apps may crop the image or shorten the text.

With **Use my homepage photo and headline** selected, saving a new portrait, name, headline or service line also updates [the sharing image](assets/social-preview.jpg). Include the updated 1200 × 630 JPEG when committing your changes. Without the editor, update the JPEG and the Open Graph tags in `index.html` directly.

The public URL is [www.aidanchandds.com](https://www.aidanchandds.com/). If you switch domains, change **Public website URL** and save. The editor updates the generated image URL too. After publishing, open both the site and [sharing image](https://www.aidanchandds.com/assets/social-preview.jpg) while signed out, then try sharing the public link in iMessage and Discord.

## Connect Google Calendar

1. Set up a 15-minute consultation appointment schedule. Review its public name, profile photo, availability, time zone and meeting details.
2. In Google Calendar on a computer, find the consultation under **Booking pages**. Copy its public link with **Copy link**.
3. Open the same page’s **Options → Sharing options → Website embed**. Choose the single consultation page if offered. Select **Inline booking page** and copy the embed code. See [Google’s instructions](https://support.google.com/calendar/answer/10733297?hl=en).
4. In [script.js](script.js), fill the two empty strings at the top. Keep the quotes around each value.

   | Setting | Value |
   | --- | --- |
   | `bookingEmbedUrl` | Only the HTTPS URL between the quotation marks of the iframe’s `src` attribute. Keep its query parameters. Replace HTML-encoded `&amp;` with `&` in the JavaScript string. |
   | `bookingPageUrl` | The public booking link copied in step 2. |

The page already includes a responsive iframe. Keep private calendar links, credentials and API keys out of the project. Both settings must be filled before the iframe loads. Clearing either restores the email-only message.

5. Refresh the preview and select **Book a free consultation**. Confirm the correct schedule appears. Test the separate Google Calendar link, email option and a complete booking on a phone and a desktop while signed out of the owner account. Cancel any test appointment afterward.

Google serves the booking interface and handles appointment details. The email option stays available if the calendar is blocked.

## Review traffic in Umami

Open [Umami Cloud](https://cloud.umami.is/) and select the tutoring site. Use the visitor and pageview counts, approximate locations and referral sources to understand traffic. Visitor counts are estimates. One page load counts as one view, even when someone jumps between sections.

| Event | What it measures |
| --- | --- |
| clicked book a free consultation | Hero consultation button |
| clicked booking in the header | Booking link in the header |
| viewed sessions & rates | At least half of the pricing block in view for a second, once per page load |
| clicked open booking calendar | Link to open the separate Google Calendar page |
| clicked email me to book | Email link below the calendar |
| clicked email address in the footer | Email link in the footer |

Check Google Calendar for completed consultations. The site cannot see actions inside the Google Calendar frame. Email clicks do not confirm that someone sent a message.

To compare referrals, append a tag such as `?utm_source=family&utm_medium=text` to the public homepage URL. Use group labels and keep names, emails and other personal details out of tags. The site keeps only the five standard UTM parameters and the referring origin in analytics URLs. It sends no link destinations or appointment details as event data.

The tracker in `index.html` uses a public website ID. The `data-domains` list controls which HTTPS hosts can load it. Update this list and the domain in Umami if you move. Local previews, embedded pages and browsers signaling Global Privacy Control or Do Not Track are excluded. Blocking analytics leaves booking available.

### Test the live site

1. After deploying, open the tutoring site's **Realtime** view in Umami. In another tab, open [the tagged test link](https://www.aidanchandds.com/?utm_source=launch_test&utm_medium=manual). This counts as a real visit.
2. Look for one pageview. Try each action in the table once without reloading. Pause at the prices for two seconds. Close any new calendar tab or email draft without booking or sending anything.
3. Check **Events** for the six names above. Section jumps should not add pageviews. Returning to the rates section should not add another view of the prices during that page load.
4. If nothing appears, open the browser's developer tools, select **Network**, filter for `umami` and reload. Check that the tracker loads and that the POST requests to `/api/send` succeed. An ad blocker or a browser privacy signal can prevent these requests.

## Deploy to GitHub Pages after approval

1. Review the content, contact address, photo choice and consultation flow. Leave the site local until Aidan approves publication.
2. In a GitHub repository, put `index.html`, `styles.css`, `script.js` and the entire `assets/` folder at the root of the `main` branch. The README is optional. Keep unrelated files and private material out of the repository.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/(root)**, then save. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
4. Visit the published URL shown by GitHub. Check both themes, all five navigation links, the consultation button, email links, images and any connected scheduler on a phone and a desktop. Verify the social preview once its public URLs are configured.

Changes pushed to the selected publishing branch will update the live site.
