# Save enquiries to Google Sheets + email alert (10 minutes)

Every form on the site (the Book-a-call section and every pop-up) saves to the same sheet. Each submission becomes a row in a Google Sheet, and an alert goes to **info@thereciprocalsolutions.com**.
Enquiries about migration or Tally are tagged **[Migration]** in the email subject and marked in the sheet.

## 1. Open the BizOne sheet
Open the sheet with the Google account that owns it:
<https://docs.google.com/spreadsheets/d/1mve4z0Lqc8BbH3gNXXeJ4udYJBmr4jFXL4oyn_wmRjo/edit>

The script is already linked to this sheet by its ID. On the first enquiry it adds an **Enquiries** tab with a header row.

## 2. Add the script
1. In the sheet: **Extensions → Apps Script**.
2. Delete what is there, paste the whole of `Code.gs` from this folder, and click **Save**.

## 3. Deploy it as a web app
1. Click **Deploy → New deployment**, then the gear icon → **Web app**.
2. Description: `BizOne enquiries`.
3. **Execute as: Me**, and **Who has access: Anyone**. "Anyone" lets the website send to it; nobody can read the sheet through it.
4. Click **Deploy**, then **Authorize access** and allow the permissions for Sheets and sending email.
   If Google shows "app isn't verified", click **Advanced → Go to project**. It is your own script.
5. Copy the **Web app URL**. It ends in `/exec`.

## 4. Connect the website
1. In the project folder, copy `.env.example` to `.env`.
2. Paste the URL: `VITE_ENQUIRY_ENDPOINT=https://script.google.com/macros/s/XXXX/exec`
3. Run `npm run build` and upload `dist/` again. On Netlify or Vercel, add the same variable in the site settings instead.

## 5. Test it
- Open the web-app URL in a browser. It should show `{"ok":true,"service":"bizone-enquiries"}`.
- Submit the form on the site, then check that a new row appears and the email arrives at info@thereciprocalsolutions.com.

## Notes
- **Changing the script later:** use **Deploy → Manage deployments → Edit → Version: New version**. The URL stays the same.
- **Alert email:** change `ALERT_EMAIL` at the top of `Code.gs` to alert someone else. Separate several addresses with commas.
- **Email limit:** free Gmail sends about 100 alert emails a day; Google Workspace sends 1,500.
- **Status column:** your team can mark leads as New, Called, Demo booked or Won.
