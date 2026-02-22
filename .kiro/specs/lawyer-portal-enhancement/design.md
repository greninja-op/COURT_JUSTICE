# Design Document: Lawyer Portal Enhancement

## Overview

The Lawyer Portal Enhancement feature extends the Court Justice system with professional calendar management and client registry capabilities specifically designed for lawyers. This feature integrates seamlessly with the existing role-based authentication system and backend APIs to provide lawyers with tools to manage their schedules, track court hearings, maintain client relationships, and communicate efficiently.

### Key Design Principles

1. **Integration First**: Leverage existing authentication, database schema, and API patterns
2. **Professional UX**: Material-UI components with consistent styling and responsive design
3. **Real-time Sync**: Calendar automatically syncs with court hearing database
4. **Data Isolation**: Each lawyer sees only their own clients and cases
5. **Minimal Backend Changes**: Reuse existing endpoints where possible

### Technology Stack

- **Frontend**: React 18 with functional components and hooks
- **UI Framework**: Material-UI (MUI) v5 for professional components
- **State Management**: React useState and useEffect hooks
- **HTTP Client**: Fetch API for authentication, Axios for other API calls
- **Backend**: Node.js + Express with existing JWT authentication
- **Database**: PostgreSQL 16 with existing schema

## Architecture

### Component Hierarchy

```
LawyerLayout (from existing system)
├── LawyerDashboard (existing)
├── Calendar (new)
│   ├── MonthNavigator
│   ├── CalendarGrid
│   │   └── DayCell[]
│   │       └── EventChip[]
│   ├── UpcomingAgenda
│   └── EventDetailModal
└── Clients (new)
    ├── SearchFilterBar
    ├── ClientTable
    │   └── ClientRow[]
    ├── AddClientModal
    ├── ChatModal
    └── ProfileModal
```

### Data Flow

```mermaid
graph TD
    A[User Login] --> B[JWT Token Generated]
    B --> C[LawyerLayout]
    C --> D[Calendar Component]
    C --> E[Clients Component]
    
    D --> F[GET /api/lawyer/hearings]
    F --> G[PostgreSQL hearings table]
    G --> H[Render Calendar Events]
    
    E --> I[Local State Management]
    I --> J[Client CRUD Operations]
    J --> K[Future: Client API Endpoints]
```

### Authentication Flow

1. User submits credentials via Login page
2. Backend validates credentials using bcryptjs
3. JWT token generated with payload: `{ id: user.id, role: user.role }`
4. Token stored in localStorage
5. All subsequent API calls include token in Authorization header
6. LawyerLayout checks role and redirects if not LAWYER

## Components and Interfaces

### Calendar Component

**File**: `frontend/src/pages/lawyer/Calendar.jsx`

**State Management**:
```javascript
const [currentDate, setCurrentDate] = useState(new Date())
const [events, setEvents] = useState([])
const [selectedEvent, setSelectedEvent] = useState(null)
const [dialogOpen, setDialogOpen] = useState(false)
const [selectedDate, setSelectedDate] = useState(null)
```

**Key Functions**:

1. **loadMockData()**: Fetches hearing data from backend
   - Calls `GET /api/lawyer/hearings`
   - Transforms hearing records into calendar events
   - Maps event types: hearing → red, meeting → blue, deadline → amber

2. **getDaysInMonth()**: Generates calendar grid
   - Calculates first day of month and day of week
   - Creates array of Date objects for each day
   - Adds null padding for days before month starts

3. **getEventsForDate(date)**: Filters events for specific date
   - Compares event.date with provided date
   - Returns array of matching events

4. **handleEventClick(event)**: Opens event detail modal
   - Sets selectedEvent state
   - Opens dialog with event details

**Event Data Structure**:
```javascript
{
  id: number,
  type: 'hearing' | 'meeting' | 'deadline',
  title: string,
  location: string,
  client: string,
  date: Date,
  time: string,
  status: 'scheduled' | 'completed' | 'pending'
}
```

**Color Coding**:
- Court Hearings: `#f44336` (Material-UI red)
- Client Meetings: `#2196f3` (Material-UI blue)
- Filing Deadlines: `#ff9800` (Material-UI amber)

**UI Components Used**:
- `Box`: Layout container
- `Paper`: Elevated surface for calendar
- `Grid`: Calendar grid layout (7 columns)
- `Card`: Individual day cells
- `Chip`: Event badges with icons
- `Dialog`: Event detail modal
- `IconButton`: Navigation controls

### Clients Component

**File**: `frontend/src/pages/lawyer/Clients.jsx`

**State Management**:
```javascript
const [searchQuery, setSearchQuery] = useState('')
const [statusFilter, setStatusFilter] = useState('all')
const [clients, setClients] = useState([])
const [addClientOpen, setAddClientOpen] = useState(false)
const [chatOpen, setChatOpen] = useState(false)
const [profileOpen, setProfileOpen] = useState(false)
const [selectedClient, setSelectedClient] = useState(null)
const [newClient, setNewClient] = useState({
  name: '', phone: '', email: '', caseType: 'Civil', status: 'Active'
})
const [chatMessage, setChatMessage] = useState('')
const [chatHistory, setChatHistory] = useState([])
const [snackbar, setSnackbar] = useState({ 
  open: false, message: '', severity: 'success' 
})
```

**Key Functions**:

1. **handleAddClient()**: Adds new client to registry
   - Validates required fields (name, phone)
   - Generates client initials for avatar
   - Creates unique case ID
   - Updates clients state array
   - Shows success notification

2. **handleOpenChat(client)**: Opens messaging interface
   - Sets selected client
   - Loads mock chat history
   - Opens chat modal

3. **handleSendMessage()**: Sends message to client
   - Appends message to chat history
   - Clears input field
   - Shows success notification

4. **handleViewProfile(client)**: Opens client profile view
   - Sets selected client
   - Opens profile modal with read-only data

5. **filteredClients**: Computed property
   - Filters by search query (name, case ID)
   - Filters by status (active, closed, pending payment)
   - Returns matching clients

**Client Data Structure**:
```javascript
{
  id: number,
  name: string,
  phone: string,
  email: string,
  case: string,
  caseId: string,
  status: 'Active' | 'Closed' | 'Pending Payment',
  nextHearing: string,
  avatar: string,
  address: string,
  feeStatus: string
}
```

**UI Components Used**:
- `Table`: Client registry table
- `TextField`: Search and form inputs
- `Select`: Dropdown filters
- `Dialog`: Modal windows
- `Avatar`: Client profile pictures
- `Chip`: Status badges
- `IconButton`: Action buttons
- `Snackbar`: Toast notifications
- `Alert`: Success/error messages

### Backend Integration

**Existing Endpoint Used**:

`GET /api/lawyer/hearings`
- **Authentication**: Required (JWT token)
- **Authorization**: LAWYER role only
- **Response**:
```javascript
{
  hearings: [
    {
      id: number,
      case_id: number,
      cnr_number: string,
      case_type: string,
      status: string,
      client_name: string,
      hearing_date: date,
      hearing_time: time
    }
  ]
}
```

**Future Endpoints Needed** (for full client management):

`GET /api/lawyer/clients`
- Returns all clients for authenticated lawyer

`POST /api/lawyer/clients`
- Creates new client record

`PUT /api/lawyer/clients/:id`
- Updates existing client

`DELETE /api/lawyer/clients/:id`
- Deletes client record

`POST /api/lawyer/clients/:id/message`
- Sends message to client

## Data Models

### Calendar Event Model

```typescript
interface CalendarEvent {
  id: number
  type: 'hearing' | 'meeting' | 'deadline'
  title: string
  location: string
  client: string
  date: Date
  time: string
  status: 'scheduled' | 'completed' | 'pending'
  
  // For hearing events
  cnr_number?: string
  case_id?: number
  court_hall?: string
}
```

**Mapping from Database**:
- `hearings.id` → `event.id`
- `hearings.hearing_date` → `event.date`
- `hearings.hearing_time` → `event.time`
- `cases.cnr_number` → `event.title` (for hearings)
- `users.full_name` → `event.client`
- Type is always 'hearing' for database-sourced events

### Client Model

```typescript
interface Client {
  id: number
  name: string
  phone: string
  email: string
  case: string
  caseId: string
  status: 'Active' | 'Closed' | 'Pending Payment'
  nextHearing: string
  avatar: string
  address: string
  feeStatus: string
  
  // Future database fields
  lawyer_id?: number
  created_at?: Date
  updated_at?: Date
}
```

**Future Database Schema**:
```sql
CREATE TABLE lawyer_clients (
  id SERIAL PRIMARY KEY,
  lawyer_id INTEGER REFERENCES users(id),
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  case_type VARCHAR(100),
  case_id VARCHAR(50),
  status VARCHAR(50) DEFAULT 'Active',
  address TEXT,
  fee_status VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Chat Message Model

```typescript
interface ChatMessage {
  sender: 'lawyer' | 'client'
  message: string
  time: string
  timestamp?: Date
}
```

**Future Database Schema**:
```sql
CREATE TABLE client_messages (
  id SERIAL PRIMARY KEY,
  client_id INTEGER REFERENCES lawyer_clients(id),
  lawyer_id INTEGER REFERENCES users(id),
  sender_role VARCHAR(20) NOT NULL,
  message TEXT NOT NULL,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read_at TIMESTAMP
);
```

### Modal State Model

```typescript
interface ModalState {
  addClientOpen: boolean
  chatOpen: boolean
  profileOpen: boolean
  selectedClient: Client | null
}
```

### Snackbar Notification Model

```typescript
interface SnackbarState {
  open: boolean
  message: string
  severity: 'success' | 'error' | 'warning' | 'info'
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Lawyer Authentication Success

*For any* user with LAWYER role and valid credentials, authenticating should result in receiving a JWT token and being granted access to lawyer routes.

**Validates: Requirements 1.1**

### Property 2: Non-Lawyer Authorization Denial

*For any* user without LAWYER role (CIVILIAN, JUDGE, ADMIN), attempting to access lawyer routes should result in access denial and redirection to their appropriate dashboard.

**Validates: Requirements 1.2**

### Property 3: Invalid Credentials Rejection

*For any* invalid credentials (wrong password, non-existent user), authentication attempts should be rejected with an error message and no access granted.

**Validates: Requirements 1.4**

### Property 4: Calendar Grid Completeness

*For any* month and year, the calendar grid should display all days of that month in the correct positions based on the day of the week the month starts.

**Validates: Requirements 2.1**

### Property 5: Event Display Completeness

*For any* day with multiple events, all events for that day should be displayed in the day's cell.

**Validates: Requirements 2.3**

### Property 6: Month Navigation Correctness

*For any* displayed month, navigating forward or backward should update the calendar to display the correct adjacent month with accurate day count and starting day.

**Validates: Requirements 2.4**

### Property 7: Calendar Header Accuracy

*For any* displayed month, the calendar header should show the correct month name and year.

**Validates: Requirements 2.5**

### Property 8: Event Type Color Mapping

*For any* calendar event, the event should be rendered with the correct color based on its type: red for hearings, blue for meetings, amber for deadlines.

**Validates: Requirements 3.1, 3.2, 3.3**

### Property 9: Event Information Display

*For any* rendered event, the event chip should display both the event title and time.

**Validates: Requirements 3.4**

### Property 10: Event Modal Opening

*For any* calendar event, clicking on it should open the event detail modal with that event's complete information.

**Validates: Requirements 4.1**

### Property 11: Event Modal Content Completeness

*For any* event displayed in a modal, the modal should show event type, title, date, time, location, client name, and status. For hearing events specifically, the modal should also display the CNR number and case title.

**Validates: Requirements 4.2, 4.3**

### Property 12: Modal Close State Preservation

*For any* calendar state, opening and closing an event modal should not modify the calendar's event data or displayed month.

**Validates: Requirements 4.4**

### Property 13: Upcoming Agenda Filtering

*For any* set of events, the agenda sidebar should display only events that occur within the next 30 days from the current date.

**Validates: Requirements 5.1, 5.3**

### Property 14: Agenda Chronological Sorting

*For any* set of upcoming events, the agenda should display them sorted chronologically by date and time (earliest first).

**Validates: Requirements 5.2**

### Property 15: Agenda Item Information

*For any* event in the agenda, the agenda item should display the event's date, time, type, and title.

**Validates: Requirements 5.4**

### Property 16: Hearing Calendar Synchronization

*For any* hearing in the database for a lawyer's cases, that hearing should appear as a calendar event when the calendar loads.

**Validates: Requirements 6.1**

### Property 17: Calendar Database Consistency

*For any* point in time, the calendar events should match the current state of hearings in the database for that lawyer.

**Validates: Requirements 6.4**

### Property 18: Hearing CNR Association

*For any* hearing event displayed in the calendar, the event should be associated with its corresponding CNR number from the database.

**Validates: Requirements 6.5**

### Property 19: Client Table Completeness

*For any* set of clients in the lawyer's registry, all clients should be displayed in the table with their information.

**Validates: Requirements 7.1**

### Property 20: Client Table Column Completeness

*For any* client displayed in the table, the row should show client name, case type, CNR number, status, contact information, and all action buttons (Message, View Profile, Edit, Delete).

**Validates: Requirements 7.2, 7.5**

### Property 21: Client Default Sorting

*For any* set of clients, when displayed without search filters, they should be sorted by creation date with most recently added clients first.

**Validates: Requirements 7.4**

### Property 22: Client Search Filtering

*For any* search query, the filtered client list should include all clients whose name, case type, or CNR number contains the search term (case-insensitive), and exclude all clients that don't match.

**Validates: Requirements 8.1, 8.2, 8.5**

### Property 23: Search Reset Completeness

*For any* client list, clearing the search field should restore the display to show all clients.

**Validates: Requirements 8.3**

### Property 24: Add Client Modal Opening

*For any* state of the client registry, clicking "Add New Client" should open a modal with an empty form containing fields for name, email, phone, case type, CNR number, and status.

**Validates: Requirements 9.1, 9.2**

### Property 25: Valid Client Addition

*For any* valid client data (non-empty name and phone), submitting the add client form should add the client to the registry, close the modal, and display the new client in the table.

**Validates: Requirements 9.3, 9.5**

### Property 26: Client Form Validation

*For any* invalid client data (missing required fields), submitting the form should display validation error messages and prevent submission.

**Validates: Requirements 9.4**

### Property 27: Edit Client Modal Pre-fill

*For any* existing client, clicking the edit button should open a modal pre-filled with that client's current data.

**Validates: Requirements 10.1**

### Property 28: Client Edit Persistence

*For any* valid edited client data, saving the changes should update the client's information in the registry and refresh the table display.

**Validates: Requirements 10.3**

### Property 29: Edit Cancel Preservation

*For any* client being edited, canceling the edit should close the modal without modifying the client's data.

**Validates: Requirements 10.4**

### Property 30: Delete Confirmation Requirement

*For any* client, clicking the delete button should open a confirmation dialog before any deletion occurs.

**Validates: Requirements 11.1**

### Property 31: Client Deletion Completion

*For any* client, confirming deletion should remove that client from the registry and update the table to no longer display them.

**Validates: Requirements 11.2**

### Property 32: Delete Cancel Preservation

*For any* client, canceling the delete confirmation should close the dialog without removing the client from the registry.

**Validates: Requirements 11.4**

### Property 33: View Profile Modal Content

*For any* client, clicking "View Profile" should open a modal displaying all of that client's information in read-only format.

**Validates: Requirements 12.1, 12.2**

### Property 34: Message Modal Opening

*For any* client, clicking "Message" should open a chat modal displaying that client's name and contact information.

**Validates: Requirements 13.1, 13.2**

### Property 35: Message Sending and History

*For any* message sent in the chat interface, the message should be added to the chat history and remain visible in the conversation.

**Validates: Requirements 13.4, 13.5**

### Property 36: API Error User Feedback

*For any* failed API call, the system should display a user-friendly error message to the lawyer.

**Validates: Requirements 15.3**

### Property 37: API Response Validation

*For any* API response with invalid or malformed data structure, the system should handle it gracefully without crashing or displaying broken UI.

**Validates: Requirements 15.4**

### Property 38: Success Notification Display

*For any* successful client operation (add, edit, delete), the system should display a success notification to the lawyer.

**Validates: Requirements 16.1**

### Property 39: Loading Indicator Display

*For any* asynchronous operation (API call, data loading), the system should display a loading indicator while the operation is in progress.

**Validates: Requirements 16.3**

### Property 40: Client Data Persistence

*For any* client data changes (add, edit, delete), the changes should persist to the database and be reflected after page reload or re-login.

**Validates: Requirements 17.1**

### Property 41: Lawyer Data Isolation

*For any* two different lawyers using the system, each lawyer should only see and be able to access their own client data, not the other lawyer's clients.

**Validates: Requirements 17.4**

## Error Handling

### Authentication Errors

**Invalid Credentials**:
- Display error message: "Invalid email or password"
- Clear password field
- Keep email field populated for retry
- Log failed attempt (security)

**Expired Token**:
- Redirect to login page
- Display message: "Your session has expired. Please log in again."
- Clear localStorage token
- Preserve intended destination for post-login redirect

**Authorization Failure**:
- Redirect to appropriate dashboard based on user role
- Display message: "You don't have permission to access this page"
- Log unauthorized access attempt

### API Errors

**Network Failure**:
- Display error: "Unable to connect to server. Please check your internet connection."
- Provide retry button
- Cache data locally if possible

**Server Error (500)**:
- Display error: "Something went wrong on our end. Please try again later."
- Log error details for debugging
- Provide contact support option

**Not Found (404)**:
- Display error: "The requested resource was not found."
- Provide navigation back to main page

**Validation Error (400)**:
- Display specific validation messages from server
- Highlight invalid form fields
- Prevent form submission until corrected

### Client Operation Errors

**Add Client Failure**:
- Display error: "Failed to add client. Please try again."
- Keep form data populated for retry
- Show specific validation errors if provided by server

**Edit Client Failure**:
- Display error: "Failed to update client information."
- Revert to previous client data
- Provide retry option

**Delete Client Failure**:
- Display error: "Failed to delete client. Please try again."
- Keep client in table
- Provide retry option

**Search/Filter Errors**:
- If search fails, display all clients
- Show warning: "Search temporarily unavailable"
- Allow manual browsing of client list

### Calendar Errors

**Hearing Data Load Failure**:
- Display error: "Unable to load hearing schedule."
- Show empty calendar with retry button
- Cache previous hearing data if available

**Event Modal Errors**:
- If event details fail to load, show basic event info
- Display error: "Some event details are unavailable."
- Provide refresh option

### Form Validation Errors

**Required Field Missing**:
- Highlight field in red
- Display message: "[Field name] is required"
- Prevent form submission

**Invalid Format**:
- Highlight field in red
- Display message: "Please enter a valid [field type]"
- Show format example (e.g., phone: "+91 XXXXX XXXXX")

**Duplicate Entry**:
- Display error: "A client with this information already exists."
- Highlight conflicting field
- Offer to view existing client

## Testing Strategy

### Dual Testing Approach

The Lawyer Portal Enhancement feature requires both unit testing and property-based testing for comprehensive coverage:

**Unit Tests**: Focus on specific examples, edge cases, and integration points
**Property Tests**: Verify universal properties across all inputs through randomization

Together, these approaches provide comprehensive coverage where unit tests catch concrete bugs and property tests verify general correctness.

### Property-Based Testing Configuration

**Library Selection**:
- **JavaScript/React**: Use `fast-check` library for property-based testing
- **Installation**: `npm install --save-dev fast-check`
- **Integration**: Works with Jest test framework

**Test Configuration**:
- Minimum 100 iterations per property test (due to randomization)
- Each property test must reference its design document property
- Tag format: `// Feature: lawyer-portal-enhancement, Property {number}: {property_text}`

**Example Property Test Structure**:
```javascript
import fc from 'fast-check'

// Feature: lawyer-portal-enhancement, Property 8: Event Type Color Mapping
test('events are colored correctly by type', () => {
  fc.assert(
    fc.property(
      fc.record({
        type: fc.constantFrom('hearing', 'meeting', 'deadline'),
        title: fc.string(),
        date: fc.date(),
        time: fc.string()
      }),
      (event) => {
        const color = getEventColor(event.type)
        if (event.type === 'hearing') expect(color).toBe('#f44336')
        if (event.type === 'meeting') expect(color).toBe('#2196f3')
        if (event.type === 'deadline') expect(color).toBe('#ff9800')
      }
    ),
    { numRuns: 100 }
  )
})
```

### Unit Testing Strategy

**Authentication Tests**:
- Test successful lawyer login with valid credentials
- Test login rejection with invalid credentials
- Test authorization denial for non-lawyer roles
- Test token storage in localStorage
- Test redirect behavior after login

**Calendar Component Tests**:
- Test calendar renders for current month
- Test month navigation (previous/next)
- Test event display on correct dates
- Test event modal opening and closing
- Test agenda sidebar rendering
- Test empty state (no events)
- Test event color coding
- Test today's date highlighting

**Client Registry Tests**:
- Test client table rendering with mock data
- Test search functionality with various queries
- Test status filter functionality
- Test add client modal opening and form submission
- Test edit client modal with pre-filled data
- Test delete confirmation dialog
- Test view profile modal
- Test message/chat modal
- Test empty state (no clients)
- Test form validation errors

**API Integration Tests**:
- Test hearing data fetch from /api/lawyer/hearings
- Test API error handling
- Test loading states during API calls
- Test data transformation from API to UI format
- Mock API responses for consistent testing

**Edge Cases to Test**:
- Empty client list
- Empty calendar (no hearings)
- Very long client names or case titles
- Special characters in search queries
- Rapid month navigation
- Multiple modals opening/closing
- Form submission with missing fields
- Network timeout scenarios
- Malformed API responses

### Integration Testing

**End-to-End Flows**:
1. Login as lawyer → View calendar → Click event → View details
2. Login as lawyer → View clients → Add new client → Verify in table
3. Login as lawyer → Search clients → View profile → Send message
4. Login as lawyer → View calendar → Navigate months → Check agenda updates
5. Login as lawyer → Edit client → Save → Verify changes persist

**Cross-Component Testing**:
- Test that calendar events sync with backend hearings
- Test that client operations update table immediately
- Test that modals don't interfere with background state
- Test that notifications appear after operations
- Test that loading indicators show during async operations

### Test Data Generators

**For Property-Based Tests**:

```javascript
// Generate random lawyer user
const lawyerArbitrary = fc.record({
  id: fc.integer({ min: 1, max: 10000 }),
  role: fc.constant('LAWYER'),
  email: fc.emailAddress(),
  password: fc.string({ minLength: 8 })
})

// Generate random calendar event
const eventArbitrary = fc.record({
  id: fc.integer({ min: 1, max: 10000 }),
  type: fc.constantFrom('hearing', 'meeting', 'deadline'),
  title: fc.string({ minLength: 5, maxLength: 100 }),
  location: fc.string({ minLength: 5, maxLength: 50 }),
  client: fc.string({ minLength: 5, maxLength: 50 }),
  date: fc.date({ min: new Date('2024-01-01'), max: new Date('2027-12-31') }),
  time: fc.string({ minLength: 5, maxLength: 10 }),
  status: fc.constantFrom('scheduled', 'completed', 'pending')
})

// Generate random client
const clientArbitrary = fc.record({
  id: fc.integer({ min: 1, max: 10000 }),
  name: fc.string({ minLength: 5, maxLength: 50 }),
  phone: fc.string({ minLength: 10, maxLength: 15 }),
  email: fc.emailAddress(),
  case: fc.constantFrom('Criminal', 'Civil', 'Family', 'Property'),
  caseId: fc.string({ minLength: 5, maxLength: 20 }),
  status: fc.constantFrom('Active', 'Closed', 'Pending Payment'),
  nextHearing: fc.string(),
  avatar: fc.string({ minLength: 2, maxLength: 3 }),
  address: fc.string({ minLength: 10, maxLength: 100 }),
  feeStatus: fc.string()
})
```

### Test Coverage Goals

- **Unit Test Coverage**: Minimum 80% code coverage
- **Property Test Coverage**: All 41 correctness properties implemented
- **Integration Test Coverage**: All major user flows covered
- **Edge Case Coverage**: All identified edge cases tested

### Continuous Testing

- Run unit tests on every commit (pre-commit hook)
- Run property tests in CI/CD pipeline
- Run integration tests before deployment
- Monitor test execution time and optimize slow tests
- Maintain test documentation with examples

### Manual Testing Checklist

Before deployment, manually verify:
- [ ] Login as lawyer with correct credentials
- [ ] Calendar displays current month correctly
- [ ] Events appear on correct dates with correct colors
- [ ] Event modal shows complete information
- [ ] Month navigation works smoothly
- [ ] Agenda shows upcoming events
- [ ] Client table displays all clients
- [ ] Search filters clients correctly
- [ ] Add client form validates and saves
- [ ] Edit client pre-fills and updates correctly
- [ ] Delete client requires confirmation
- [ ] View profile shows all client details
- [ ] Message modal opens with client info
- [ ] All modals close properly
- [ ] Error messages display for failures
- [ ] Success notifications appear after operations
- [ ] Loading indicators show during async operations
- [ ] Responsive design works on tablet
- [ ] No console errors in browser
