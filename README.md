# Dabba Ji – Homemade Food Delivery Website

**Tagline:** *Ghar Jaisa Khana, Har Roz!*  
**Location:** Solan, Himachal Pradesh (Pre-Launch Preview)

## Project Structure

```
dabba-ji-website/
├── index.html          # Multi-section semantic HTML5 page
├── styles/
│   └── main.css        # Warm orange, cream & dark green responsive styles
├── scripts/
│   └── main.js         # Navigation, AI Meal Matcher preview, forms & Google Forms hook
├── assets/
│   └── images/         # Realistic homemade Indian food photography
└── README.md           # Setup & customization instructions
```

## Before Going Live (Checklist)

1. **Update Contact Placeholders** in `index.html` (`#contact` section):
   - Replace `+91 [XXXXX-XXXXX]` with your official phone number.
   - Replace `[contact-email@example.com]` with your official email address.
   - Update the social media `<a class="social-chip" href="...">` links with your real handles.
2. **Confirm Sample Prices** in `index.html` (`#meals` section):
   - Edit the illustrative prices (`₹95`, `₹2,499`, `₹149`, `₹129`, `From ₹110`) and remove/update the illustrative pricing notice once live.
3. **Connect Your Existing Google Form** in `scripts/main.js`:
   - Open your Google Form, generate a **Pre-filled link** (`⋮` → *Get pre-filled link*), and extract the `formResponse` URL and `entry.XXXXXXXXX` IDs for each field.
   - Paste them into `GOOGLE_FORM_CONFIG` at the top of `scripts/main.js` and set `enabled: true`.
