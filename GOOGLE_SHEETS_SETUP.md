# Google Sheets Contact Form Setup Instructions

## ✅ What's Been Done
Your contact form is now ready to save submissions to Google Sheets! The code has been integrated into your portfolio.

## 🔧 Complete Setup (5 minutes)

### Step 1: Create Google Sheet
1. Go to https://sheets.google.com
2. Create a new spreadsheet named **"Portfolio Contact Form"**
3. In Row 1, add these column headers:
   - **A1:** Name
   - **B1:** Email
   - **C1:** Message
   - **D1:** Timestamp

### Step 2: Set Up Google Apps Script
1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code
3. Paste this code:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.name,
      data.email,
      data.message,
      new Date()
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

4. Click the **💾 Save** icon (or Ctrl+S)
5. Name the project: **"Portfolio Form Handler"**

### Step 3: Deploy the Script
1. Click **Deploy** → **New deployment**
2. Click the ⚙️ gear icon next to "Select type"
3. Choose **Web app**
4. Configure settings:
   - **Execute as:** Me (your email)
   - **Who has access:** Anyone
5. Click **Deploy**
6. **Authorize access** (you'll need to grant permissions)
7. **COPY THE WEB APP URL** - it looks like:
   ```
   https://script.google.com/macros/s/AKfycbx.../exec
   ```

### Step 4: Add URL to Your Portfolio
1. Open: `src/components/contact/Contact.tsx`
2. Find line 49: `const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';`
3. Replace `'YOUR_GOOGLE_SCRIPT_URL_HERE'` with your copied URL
4. Save the file

### Step 5: Test It!
1. Run your portfolio: `npm run dev`
2. Go to the Contact section
3. Fill out the form and click "Send Message"
4. Check your Google Sheet - the data should appear!

## 📊 Features Included

✅ **Form validation** - All fields required
✅ **Loading states** - Shows "Sending..." while submitting
✅ **Success feedback** - Green checkmark when sent
✅ **Error handling** - Red alert if something fails
✅ **Auto-reset** - Form clears after successful submission
✅ **Timestamp** - Automatically records when form was submitted

## 🔒 Privacy & Security

- Only you can access the Google Sheet
- Form submissions are stored securely in your Google account
- No third-party services involved
- You can download data as Excel anytime from Google Sheets

## 📥 Export to Excel

To export your contact data to Excel:
1. Open your Google Sheet
2. Click **File** → **Download** → **Microsoft Excel (.xlsx)**

## ❓ Troubleshooting

**Form not submitting?**
- Make sure you replaced `YOUR_GOOGLE_SCRIPT_URL_HERE` with your actual URL
- Check that the Google Script is deployed as "Anyone" can access

**Data not appearing in sheet?**
- Verify column headers are exactly: Name, Email, Message, Timestamp
- Check Apps Script execution logs in Google Apps Script editor

**Authorization issues?**
- You may need to authorize the script when deploying
- Google will show a warning - click "Advanced" → "Go to [your project]"

---

Need help? The form will show success/error messages to guide you! 🚀
