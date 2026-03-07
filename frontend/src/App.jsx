import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Box } from '@mui/material'
import Login from './pages/Login'
import Register from './pages/Register'
import LawyerRegister from './pages/LawyerRegister'
import Dashboard from './pages/Dashboard'
import CaseFile from './pages/CaseFile'
import LawyerDashboard from './pages/LawyerDashboard'
import JudgeDashboard from './pages/judge/JudgeDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AdminDashboardNew from './pages/admin/AdminDashboard'
import PendingLawyers from './pages/admin/PendingLawyers'
import CreateJudge from './pages/admin/CreateJudge'
import AuditLogs from './pages/admin/AuditLogs'
import UserManagement from './pages/admin/UserManagement'
import CourtSettings from './pages/admin/CourtSettings'
import Settings from './pages/admin/Settings'
import DesignTest from './pages/admin/DesignTest'
import DesignTest2 from './pages/admin/DesignTest2'
import AdminDashboardTest from './pages/admin/AdminDashboardTest'
import AdminLayout from './components/AdminLayout'
import NewFilings from './pages/judge/NewFilings'
import Courtroom from './pages/judge/Courtroom'
import WriteJudgment from './pages/judge/WriteJudgment'
import JudgeProfile from './pages/judge/JudgeProfile'
import JudgeLayout from './components/JudgeLayout'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import CivilianLayout from './components/CivilianLayout'
import LawyerLayout from './components/LawyerLayout'
import CivilianDashboard from './pages/civilian/CivilianDashboard'
import FileCase from './pages/civilian/FileCase'
import FileNewCase from './pages/lawyer/FileNewCase'
import LawyerProfile from './pages/lawyer/LawyerProfile'
import MyCases from './pages/civilian/MyCases'
import CaseDetails from './pages/civilian/CaseDetails'
import Notices from './pages/civilian/Notices'
import Profile from './pages/civilian/Profile'
import LegalAssistant from './pages/civilian/LegalAssistant'
import PetitionBuilder from './pages/civilian/PetitionBuilder'
import CaseSummarizer from './pages/judge/CaseSummarizer'
import LawyerDashboardNew from './pages/lawyer/LawyerDashboard'
import Docket from './pages/lawyer/Docket'
import Clients from './pages/lawyer/Clients'
import Calendar from './pages/lawyer/Calendar'
import OCRScanner from './pages/lawyer/OCRScanner'
import TemplateBuilder from './pages/lawyer/TemplateBuilder'
import JudgeCalendar from './pages/judge/JudgeCalendar'
import JudgeDashboardTest from './pages/judge/JudgeDashboardTest'

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
})

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register/lawyer" element={<LawyerRegister />} />
          
          {/* Civilian Routes with Sidebar Layout */}
          <Route path="/civilian" element={
            <ProtectedRoute allowedRoles={['CIVILIAN']}>
              <CivilianLayout />
            </ProtectedRoute>
          }>
            <Route index element={<CivilianDashboard />} />
            <Route path="file-case" element={<FileCase />} />
            <Route path="my-cases" element={<MyCases />} />
            <Route path="case/:id" element={<CaseDetails />} />
            <Route path="notices" element={<Notices />} />
            <Route path="legal-assistant" element={<LegalAssistant />} />
            <Route path="petition-builder" element={<PetitionBuilder />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          
          {/* Judge Routes with Sidebar Layout */}
          <Route path="/judge" element={
            <ProtectedRoute allowedRoles={['JUDGE']}>
              <JudgeLayout />
            </ProtectedRoute>
          }>
            <Route index element={<JudgeDashboard />} />
            <Route path="new-filings" element={<NewFilings />} />
            <Route path="active-cases" element={<Courtroom />} />
            <Route path="write-judgment" element={<WriteJudgment />} />
            <Route path="case-summarizer" element={<CaseSummarizer />} />
            <Route path="calendar" element={<JudgeCalendar />} />
            <Route path="profile" element={<JudgeProfile />} />
          </Route>
          
          {/* Lawyer Routes with Sidebar Layout */}
          <Route path="/lawyer" element={
            <ProtectedRoute allowedRoles={['LAWYER']}>
              <LawyerLayout />
            </ProtectedRoute>
          }>
            <Route index element={<LawyerDashboardNew />} />
            <Route path="docket" element={<Docket />} />
            <Route path="file-case" element={<FileNewCase />} />
            <Route path="clients" element={<Clients />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="ocr-scanner" element={<OCRScanner />} />
            <Route path="template-builder" element={<TemplateBuilder />} />
            <Route path="profile" element={<LawyerProfile />} />
          </Route>
          
          {/* Admin Routes with Sidebar Layout */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<AdminDashboardNew />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="pending-lawyers" element={<PendingLawyers />} />
            <Route path="create-judge" element={<CreateJudge />} />
            <Route path="court-settings" element={<CourtSettings />} />
            <Route path="audit-logs" element={<AuditLogs />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          
          {/* Design Test - standalone route (no AdminLayout wrapper) */}
          <Route path="/admin/design-test" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <DesignTest />
            </ProtectedRoute>
          } />
          <Route path="/admin/design-test-2" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <DesignTest2 />
            </ProtectedRoute>
          } />
          <Route path="/admin/dashboard-test" element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboardTest />
            </ProtectedRoute>
          } />

          {/* Judge Dashboard Test - standalone route */}
          <Route path="/judge/dashboard-test" element={
            <ProtectedRoute allowedRoles={['JUDGE']}>
              <JudgeDashboardTest />
            </ProtectedRoute>
          } />
          
          {/* Legacy Routes */}
          <Route path="/dashboard" element={
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar />
              <Box component="main" sx={{ flexGrow: 1 }}>
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              </Box>
            </Box>
          } />
          
          <Route path="/case/file" element={
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar />
              <Box component="main" sx={{ flexGrow: 1 }}>
                <ProtectedRoute>
                  <CaseFile />
                </ProtectedRoute>
              </Box>
            </Box>
          } />
          
          {/* Default Redirect */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </ThemeProvider>
  )
}

export default App
