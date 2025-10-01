# IspyoShield - Educational Security Application

## Overview

IspyoShield is an educational web application built with Flask that simulates antivirus and digital security software functionality. The application is designed purely for learning purposes and does NOT detect real viruses or malware. It demonstrates how security applications work, including scanning processes, threat detection, quarantine management, and freemium business models.

The application provides a realistic user experience with animated scans, simulated threats, and premium feature demonstrations - all in a safe, educational environment that doesn't access user data or system files.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- Vanilla HTML5, CSS3, and JavaScript (no frontend frameworks)
- Jinja2 templating engine (Flask's default)
- Responsive design with CSS Grid and Flexbox

**Template Structure:**
- Base template (`base.html`) provides consistent navigation and footer across all pages
- Page-specific templates extend the base: `index.html`, `dashboard.html`, `scan.html`, `premium.html`, `pricing.html`
- Client-side JavaScript modules separated by functionality: `main.js` (notifications), `dashboard.js` (threat removal), `scan.js` (scan simulation), `premium.js` (license activation), `pricing.js` (purchase handling)

**Design Patterns:**
- Component-based CSS with reusable classes for cards, buttons, and status indicators
- Notification system for user feedback implemented as DOM manipulation
- Progressive enhancement approach - core functionality works without JavaScript

### Backend Architecture

**Web Framework:**
- Flask 3.0+ (lightweight Python web framework)
- Single-file application architecture (`app.py`)
- Template rendering using Jinja2
- JSON API endpoints for dynamic interactions

**Application Structure:**
- Route handlers for page rendering: `/`, `/dashboard`, `/scan`, `/premium`, `/pricing`
- API endpoints for AJAX operations: `/api/remove-threat/<id>`, `/api/remove-all`, `/api/activate-license`, `/api/scan`
- In-memory data storage using Python lists (no persistent database)

**Key Features:**
1. **Scan Simulation**: Multi-step scanning process with realistic progress animation
2. **Threat Management**: Display, removal, and tracking of simulated threats
3. **Freemium Model**: Free features available, premium features locked with visual indicators
4. **Educational Focus**: Clear disclaimers throughout the application

**Data Models:**
- `FAKE_THREATS`: Predefined list of simulated threats with properties (id, name, location, severity, type, icon)
- `detected_threats`: Runtime list tracking currently active threats in the user's session

### Session Management

**Current Implementation:**
- Global `detected_threats` list shared across all users (suitable for single-user educational demo)
- No authentication or user management system
- No persistent storage - threats reset on application restart

**Scalability Considerations:**
- For multi-user scenarios, would need session-based or database-backed threat storage
- Could implement Flask sessions or database tables to track user-specific data

### Security Considerations

**Educational Safety:**
- Application explicitly does NOT access real file systems, processes, or sensitive data
- All scanning and threat detection is simulated with timers and random data
- Clear disclaimers on every page warning users this is educational only
- No actual malware detection capabilities

## External Dependencies

### Python Packages
- **Flask** (>=3.0, <4.0): Web framework for routing, templating, and HTTP handling
  - Used for: Application structure, route handling, template rendering, JSON responses

### Frontend Assets
- No external CSS frameworks (Bootstrap, Tailwind, etc.)
- No JavaScript libraries (jQuery, React, Vue, etc.)
- All styling and interactions implemented with vanilla code

### Potential Future Integrations
- **Payment Gateway**: For implementing real premium purchases (currently simulated)
- **Database System**: SQLite or PostgreSQL for persistent storage of user data and threat history
- **Authentication**: Flask-Login or similar for user account management
- **Email Service**: For license delivery and notifications (if premium features become real)

### Static Asset Structure
```
static/
├── css/
│   └── style.css          # All application styles
└── js/
    ├── main.js            # Notification system
    ├── dashboard.js       # Threat removal logic
    ├── scan.js            # Scan simulation engine
    ├── premium.js         # License activation
    └── pricing.js         # Purchase simulation
```

### Development Environment
- **Platform**: Designed for Replit execution
- **Python Version**: 3.11 or newer
- **Browser Compatibility**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Deployment**: Single-file Flask app suitable for lightweight hosting
- **Debug Mode**: Disabled by default (can be enabled with `FLASK_DEBUG=true` environment variable)
- **Dependencies**: Managed via `requirements.txt` (Flask>=3.0,<4.0)

## Recent Changes (October 2025)

### Latest Update
- Implemented complete IspyoShield prototype with all requested features
- Added scan system with realistic animation (7 steps: file system, registry, processes, memory, etc.)
- Created threat management system with removal capabilities
- Implemented freemium model with locked premium features
- Added pricing page with three tiers (Free, Rp75k/year, Rp99k/lifetime)
- Created comprehensive README.md in Bahasa Indonesia
- Configured secure deployment settings (debug mode off by default)
- All APIs tested and verified working correctly