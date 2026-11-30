
# LinkedIn Exact Job Title Filter 4.1.0

**Your job search. Your keywords. Your results.**

![LinkedIn Exact Job Title Filter Screenshot](./Screenshot%20Linkedin.png)

## Overview

Tired of LinkedIn's AI-powered job search returning irrelevant job listings?

LinkedIn Exact Job Title Filter gives you back control of your job search by hiding listings that don't contain your exact search phrase in their job title.

For example, filtering for "Developer Advocate" will display Senior Developer Advocate and Staff Developer Advocate roles, while hiding Software Engineer, Senior Developer, and other unrelated positions.

## Features

- Exact, consecutive job title phrase matching.
- Case-insensitive filtering.
- Automatically hides nonmatching job cards.
- Supports dynamically loaded job listings.
- Manually apply and clear filters.
- No default search phrase.
- Persistent filter preferences.
- Local browser processing.
- No accounts, API keys, or subscriptions required.

## Installation

### Manual Installation

1. Download or clone this repository.
2. Add your `icons` folder beside `manifest.json`.
3. Ensure the icons folder contains:
   - `icon16.png`
   - `icon32.png`
   - `icon48.png`
   - `icon96.png`
   - `icon128.png`
4. Navigate to `chrome://extensions`.
5. Enable Developer mode.
6. Click **Load unpacked**.
7. Select the extension folder.
8. Open or refresh LinkedIn Jobs.

### Updating an Existing Installation

Replace the existing extension files while retaining your icons folder. Reload the extension from `chrome://extensions` and refresh LinkedIn Jobs.

## How to Use

1. Navigate to LinkedIn Jobs.
2. Open the extension from your Chrome toolbar.
3. Enter your desired job title phrase.
4. Click **Apply filter** or press Enter.
5. Only matching job listings will remain visible.
6. Click **Clear filter** to restore all job listings.

The extension starts with an empty filter, ignoring older automatic search settings. Typing alone does not change the applied filter.

The applied phrase persists across reloads and popup openings until you apply another phrase or clear the filter.

LinkedIn search terms are never automatically applied.

## Privacy Policy

### Overview

LinkedIn Exact Job Title Filter respects your privacy and is designed to operate locally within your browser.

### Data Collection

The extension does not collect, transmit, sell, or share personal information with external parties.

The extension does not collect:

- Personally identifiable information.
- Authentication credentials.
- Financial information.
- Location information.
- Browsing history.
- Personal communications.
- Job application history.
- Analytics or tracking information.

### Local Data Storage

The extension uses Chrome's local storage functionality to remember your applied job title filter and related extension preferences.

This information is stored locally in your browser and is not transmitted to external servers.

### Website Content

The extension reads job titles and relevant page elements on LinkedIn solely to determine which job listings match your specified filter.

Website content is processed locally and is not collected or transmitted externally.

### Browser Permissions

The extension requires limited browser permissions to perform its core functionality:

- **Storage:** Remembers your selected filter and extension preferences.
- **LinkedIn website access:** Identifies job listings and hides cards that do not match your applied filter.

These permissions are used exclusively to support the extension's stated purpose.

### Third-Party Services

The extension does not use external APIs, analytics services, advertising networks, tracking services, or remote servers.

### Data Sharing

The extension does not sell, transfer, or share user data with third parties.

User data is not used for advertising, profiling, creditworthiness assessments, or purposes unrelated to the extension's functionality.

### User Control

Users can clear their saved filter at any time using the Clear filter button or remove locally stored extension data by uninstalling the extension.

### Changes to This Privacy Policy

This privacy policy may be updated to reflect changes in the extension's functionality. Updated versions will be published in this repository.

### Contact

For questions, privacy concerns, bug reports, or feature requests, please open an issue in this GitHub repository.

## Disclaimer

LinkedIn Exact Job Title Filter is an independently developed browser extension. It is not affiliated with, sponsored by, maintained by, or endorsed by LinkedIn or Microsoft.

The extension modifies the local display of LinkedIn job search results. It does not modify LinkedIn's search algorithm or retrieve additional job listings.

## Contributing

Bug reports, feature requests, and pull requests are welcome.

---

**Search smarter. Scroll less. Apply with purpose.**
