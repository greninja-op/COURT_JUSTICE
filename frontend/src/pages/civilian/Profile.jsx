/* ═══ Civilian Profile — Azure Glass Theme ═══ */
import { useState, useEffect } from 'react';
import { Box, Typography, Skeleton, Switch } from '@mui/material';
import {
  Edit as EditIcon,
  CameraAlt as CameraIcon,
  Verified as VerifiedIcon,
  Gavel as GavelIcon,
  Description as DocIcon,
  Message as MsgIcon,
  LinkOff as UnlinkIcon,
  Upload as UploadIcon,
  Visibility as ViewIcon,
  PersonAdd as FindLawyerIcon,
  Lock as LockIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import api from '../../api/axios';
import { C, G, FF, MONO, GlassCard, PageWrapper, SectionHeader, StatusBadge } from './civilianTheme';

const inputSx = {
  fontFamily: FF, fontSize: '0.82rem', color: C.text,
  width: '100%', padding: '12px 16px',
  background: C.surface, border: `1px solid ${C.glassB}`,
  borderRadius: '12px', outline: 'none',
  transition: 'border-color 0.2s',
};
const labelSx = { fontFamily: FF, fontSize: '0.68rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 0.8, display: 'block' };

export default function Profile() {
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const [user, setUser] = useState(storedUser);
  const [activeTab, setActiveTab] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(false);
  const [originalData, setOriginalData] = useState(null);

  // Prefill immediately from localStorage so the form is never blank
  const initialData = {
    name: storedUser.full_name || '',
    civilianId: storedUser.id ? `CIV-${storedUser.id}` : '',
    dob: storedUser.dob || '',
    gender: storedUser.gender || 'Male',
    phone: storedUser.phone || '',
    email: storedUser.email || '',
    address: storedUser.address || '',
    aadhaarVerified: true, aadhaarLast4: '8899', activeCases: 2, linkedLawyers: 1,
  };
  const [profileData, setProfileData] = useState(initialData);

  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [showPasswordSection, setShowPasswordSection] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/users/profile');
        if (response.data.success) {
          const u = response.data.user;
          const d = {
            name: u.full_name || '', civilianId: `CIV-${u.id}`, dob: u.dob || '', gender: u.gender || 'Male',
            phone: u.phone || '', email: u.email || '', address: u.address || '',
            aadhaarVerified: true, aadhaarLast4: '8899', activeCases: 2, linkedLawyers: 1,
          };
          setProfileData(d);
          setOriginalData(d);
        }
      } catch (error) {
        // Silently fall back to localStorage data — no toast
        console.warn('Profile fetch failed, using cached data');
        setOriginalData(initialData);
      }
    };
    fetchProfile();
  }, []);

  const [linkedLawyer, setLinkedLawyer] = useState({
    name: 'Adv. Rahul Nair', barId: 'KL/2015/12345', specialization: 'Criminal Defense',
    status: 'Active', phone: '+91 98765 12345', email: 'rahul.nair@lawfirm.com',
  });

  const [documents, setDocuments] = useState([
    { id: 1, name: 'Aadhaar Card', type: 'Identity Proof', status: 'Verified', uploadedOn: '15 Jan 2026' },
    { id: 2, name: 'PAN Card', type: 'Identity Proof', status: 'Verified', uploadedOn: '15 Jan 2026' },
    { id: 3, name: 'Address Proof', type: 'Residence Proof', status: 'Pending', uploadedOn: '20 Jan 2026' },
  ]);

  const showMsg = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  const handleSaveChanges = async () => {
    if (!profileData.name.trim()) { showMsg('Name cannot be empty', 'error'); return; }
    if (!profileData.phone.trim()) { showMsg('Phone number cannot be empty', 'error'); return; }
    try {
      const response = await api.put('/users/profile', { full_name: profileData.name, phone: profileData.phone, address: profileData.address, email: profileData.email });
      if (response.data.success) {
        const u = response.data.user;
        const updated = { ...profileData, name: u.full_name, phone: u.phone, email: u.email, address: u.address };
        setProfileData(updated);
        setOriginalData(updated);
        const stored = JSON.parse(localStorage.getItem('user') || '{}');
        stored.full_name = u.full_name; stored.email = u.email;
        localStorage.setItem('user', JSON.stringify(stored));
        setUser(stored);
        showMsg('Profile Updated Successfully!');
        setIsEditing(false);
      }
    } catch (error) {
      showMsg(error.response?.data?.message || 'Failed to update profile', 'error');
    }
  };

  const handleCancelEdit = () => { setProfileData(originalData); setIsEditing(false); showMsg('Changes discarded', 'info'); };

  const handleChangePassword = async () => {
    if (!passwordData.currentPassword) { showMsg('Current password is required', 'error'); return; }
    if (!passwordData.newPassword || passwordData.newPassword.length < 6) { showMsg('Password must be at least 6 characters', 'error'); return; }
    if (passwordData.newPassword !== passwordData.confirmPassword) { showMsg('Passwords do not match', 'error'); return; }
    try {
      const response = await api.put('/users/profile', { current_password: passwordData.currentPassword, new_password: passwordData.newPassword });
      if (response.data.success) {
        showMsg('Password changed successfully!');
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setShowPasswordSection(false);
      }
    } catch (error) {
      showMsg(error.response?.data?.message || 'Failed to change password', 'error');
    }
  };

  const handleUnlinkLawyer = () => {
    if (window.confirm(`Are you sure you want to unlink ${linkedLawyer.name}?`)) {
      setLinkedLawyer(null);
      setProfileData(prev => ({ ...prev, linkedLawyers: 0 }));
      showMsg('Lawyer Unlinked Successfully', 'warning');
    }
  };

  const handleUploadDocument = () => {
    showMsg('Uploading document...', 'info');
    setTimeout(() => {
      setDocuments(prev => [...prev, { id: prev.length + 1, name: 'New Document', type: 'Identity Proof', status: 'Pending', uploadedOn: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) }]);
      showMsg('Document Uploaded Successfully!');
    }, 1000);
  };

  const tabs = ['Personal Details', 'Legal Connections', 'Documents'];

  return (
    <PageWrapper>
      <SectionHeader label="Account" title="My Profile" />
      <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2, mt: -2, mb: 4 }}>Manage your personal details and legal identity</Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '320px 1fr' }, gap: 3 }}>

        {/* ─── Left: Identity Card ─── */}
        <GlassCard sx={{ p: 0, overflow: 'hidden', alignSelf: 'start' }} hover={false} delay={0.1}>
          <Box sx={{ p: 3, background: G.hero, position: 'relative' }}>
            <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.2)' }} />
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', fontWeight: 600, color: 'rgba(255,255,255,0.8)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>Citizen Legal Identity</Typography>
              <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: '#fff' }}>ID Card</Typography>
            </Box>
          </Box>

          <Box sx={{ p: 3, pt: 0, mt: -3, textAlign: 'center' }}>
            <Box sx={{ position: 'relative', display: 'inline-block', mb: 2 }}>
              <Box sx={{ width: 100, height: 100, borderRadius: '50%', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `3px solid ${C.bg2}`, boxShadow: `0 4px 20px ${C.p1}30`, fontFamily: FF, fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
                {profileData.name.charAt(0) || 'C'}
              </Box>
              <Box sx={{ position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: `2px solid ${C.bg2}` }}>
                <CameraIcon sx={{ fontSize: 14, color: '#fff' }} />
              </Box>
            </Box>

            <Typography sx={{ fontFamily: FF, fontSize: '1.05rem', fontWeight: 700, color: C.text }}>{profileData.name}</Typography>
            <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', color: C.text3, mb: 2 }}>ID: {profileData.civilianId}</Typography>

            <StatusBadge label={`Aadhaar Verified (****${profileData.aadhaarLast4})`} color={C.emerald} bg={C.greenBg} />

            <Box sx={{ borderTop: `1px solid ${C.glassB}`, mt: 2.5, pt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {[
                { label: 'Active Cases', value: profileData.activeCases, color: C.p2 },
                { label: 'Lawyers Linked', value: profileData.linkedLawyers, color: C.cyan },
              ].map(s => (
                <Box key={s.label} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <GavelIcon sx={{ fontSize: 16, color: s.color }} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>{s.label}</Typography>
                  </Box>
                  <Box sx={{ fontFamily: MONO, fontSize: '0.78rem', fontWeight: 700, color: C.text, bgcolor: C.surface, px: 1.2, py: 0.2, borderRadius: '8px' }}>{s.value}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </GlassCard>

        {/* ─── Right: Tab Content ─── */}
        <GlassCard sx={{ p: 0, overflow: 'hidden' }} hover={false} delay={0.15}>
          {/* Tab Bar */}
          <Box sx={{ display: 'flex', borderBottom: `1px solid ${C.glassB}` }}>
            {tabs.map((t, i) => (
              <Box key={t} onClick={() => setActiveTab(i)}
                sx={{
                  px: 3, py: 1.8, cursor: 'pointer',
                  fontFamily: FF, fontSize: '0.78rem', fontWeight: 600,
                  color: activeTab === i ? C.p2 : C.text3,
                  borderBottom: `2px solid ${activeTab === i ? C.p2 : 'transparent'}`,
                  transition: 'all 0.2s', '&:hover': { color: C.text },
                }}>
                {t}
              </Box>
            ))}
          </Box>

          {/* ═══ Tab 0: Personal Details ═══ */}
          {activeTab === 0 && (
            <Box sx={{ p: 3 }}>
              {loading ? (
                <Box>{[1, 2, 3, 4].map(i => <Skeleton key={i} height={56} sx={{ mb: 2, bgcolor: 'rgba(255,255,255,0.04)', borderRadius: '12px' }} />)}</Box>
              ) : (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.text }}>Personal Information</Typography>
                    {!isEditing && (
                      <Box onClick={() => setIsEditing(true)}
                        sx={{ px: 2.5, py: 0.8, borderRadius: '10px', background: C.surface, border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, transition: 'all 0.2s', '&:hover': { borderColor: C.p2, bgcolor: C.surfaceH } }}>
                        <EditIcon sx={{ fontSize: 16 }} /> Edit Profile
                      </Box>
                    )}
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5 }}>
                    {[
                      { label: 'Full Name', key: 'name', full: false },
                      { label: 'Date of Birth', key: 'dob', type: 'date', full: false },
                      { label: 'Phone Number', key: 'phone', full: false },
                      { label: 'Gender', key: 'gender', full: false },
                    ].map(f => (
                      <Box key={f.key}>
                        <Typography sx={labelSx}>{f.label}</Typography>
                        {f.key === 'gender' ? (
                          <Box component="select" value={profileData.gender} onChange={(e) => setProfileData({ ...profileData, gender: e.target.value })} disabled={!isEditing}
                            sx={{ ...inputSx, appearance: 'none', opacity: isEditing ? 1 : 0.6 }}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </Box>
                        ) : (
                          <Box component="input" type={f.type || 'text'} value={profileData[f.key]} onChange={(e) => setProfileData({ ...profileData, [f.key]: e.target.value })} disabled={!isEditing}
                            sx={{ ...inputSx, opacity: isEditing ? 1 : 0.6 }} />
                        )}
                      </Box>
                    ))}
                    <Box sx={{ gridColumn: { md: '1 / -1' } }}>
                      <Typography sx={labelSx}>Email Address</Typography>
                      <Box component="input" type="email" value={profileData.email} onChange={(e) => setProfileData({ ...profileData, email: e.target.value })} disabled={!isEditing}
                        sx={{ ...inputSx, opacity: isEditing ? 1 : 0.6 }} />
                    </Box>
                    <Box sx={{ gridColumn: { md: '1 / -1' } }}>
                      <Typography sx={labelSx}>Permanent Address</Typography>
                      <Box component="textarea" rows={3} value={profileData.address} onChange={(e) => setProfileData({ ...profileData, address: e.target.value })} disabled={!isEditing}
                        sx={{ ...inputSx, resize: 'vertical', minHeight: 80, opacity: isEditing ? 1 : 0.6 }} />
                    </Box>
                  </Box>

                  {isEditing && (
                    <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                      <Box onClick={handleSaveChanges} sx={{ px: 4, py: 1.2, borderRadius: '12px', background: G.primary, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)' } }}>Save Changes</Box>
                      <Box onClick={handleCancelEdit} sx={{ px: 4, py: 1.2, borderRadius: '12px', border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text, cursor: 'pointer', transition: 'all 0.2s', '&:hover': { borderColor: C.p2 } }}>Cancel</Box>
                    </Box>
                  )}

                  {/* Security */}
                  <Box sx={{ borderTop: `1px solid ${C.glassB}`, mt: 4, pt: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.text }}>Security Settings</Typography>
                      <Box onClick={() => setShowPasswordSection(!showPasswordSection)}
                        sx={{ px: 2.5, py: 0.8, borderRadius: '10px', border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, transition: 'all 0.2s', '&:hover': { borderColor: C.p2, bgcolor: C.surfaceH } }}>
                        <LockIcon sx={{ fontSize: 16 }} /> {showPasswordSection ? 'Cancel' : 'Change Password'}
                      </Box>
                    </Box>
                    {showPasswordSection && (
                      <GlassCard sx={{ p: 3 }} hover={false}>
                        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.5 }}>
                          <Box sx={{ gridColumn: { md: '1 / -1' } }}>
                            <Typography sx={labelSx}>Current Password</Typography>
                            <Box component="input" type="password" value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} sx={inputSx} />
                          </Box>
                          <Box>
                            <Typography sx={labelSx}>New Password</Typography>
                            <Box component="input" type="password" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} sx={inputSx} />
                            <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, mt: 0.5 }}>Minimum 6 characters</Typography>
                          </Box>
                          <Box>
                            <Typography sx={labelSx}>Confirm Password</Typography>
                            <Box component="input" type="password" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} sx={inputSx} />
                          </Box>
                        </Box>
                        <Box onClick={handleChangePassword} sx={{ mt: 3, display: 'inline-flex', alignItems: 'center', gap: 1, px: 3, py: 1.2, borderRadius: '12px', background: G.primary, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)' } }}>
                          <LockIcon sx={{ fontSize: 16 }} /> Update Password
                        </Box>
                      </GlassCard>
                    )}
                  </Box>
                </>
              )}
            </Box>
          )}

          {/* ═══ Tab 1: Legal Connections ═══ */}
          {activeTab === 1 && (
            <Box sx={{ p: 3 }}>
              {linkedLawyer ? (
                <GlassCard sx={{ p: 3 }} hover={false}>
                  <Box sx={{ display: 'flex', gap: 2.5 }}>
                    <Box sx={{ width: 56, height: 56, borderRadius: '16px', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FF, fontSize: '1.3rem', fontWeight: 800, color: '#fff', flexShrink: 0 }}>
                      {linkedLawyer.name.charAt(4)}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                        <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.text }}>{linkedLawyer.name}</Typography>
                        <StatusBadge label={linkedLawyer.status} color={C.emerald} bg={C.greenBg} />
                      </Box>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', color: C.text3, mb: 0.5 }}>Bar Council ID: {linkedLawyer.barId}</Typography>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>{linkedLawyer.phone} • {linkedLawyer.email}</Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                    <Box onClick={() => showMsg('Opening chat with lawyer...', 'info')}
                      sx={{ px: 3, py: 1, borderRadius: '10px', background: G.primary, fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)' } }}>
                      <MsgIcon sx={{ fontSize: 16 }} /> Message
                    </Box>
                    <Box onClick={handleUnlinkLawyer}
                      sx={{ px: 3, py: 1, borderRadius: '10px', border: `1px solid ${C.red}40`, fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.red, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, transition: 'all 0.2s', '&:hover': { bgcolor: C.redBg } }}>
                      <UnlinkIcon sx={{ fontSize: 16 }} /> Unlink
                    </Box>
                  </Box>
                </GlassCard>
              ) : (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <GavelIcon sx={{ fontSize: 56, color: C.textD, mb: 2 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 600, color: C.text3, mb: 1 }}>No Lawyer Linked</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.textD, mb: 3 }}>Connect with a lawyer to get legal assistance</Typography>
                  <Box onClick={() => showMsg('Lawyer directory feature coming soon', 'info')}
                    sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 4, py: 1.2, borderRadius: '12px', background: G.primary, fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: '#fff', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)' } }}>
                    <FindLawyerIcon sx={{ fontSize: 18 }} /> Find a Lawyer
                  </Box>
                </Box>
              )}
            </Box>
          )}

          {/* ═══ Tab 2: Documents ═══ */}
          {activeTab === 2 && (
            <Box sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.text }}>Uploaded Documents</Typography>
                <Box onClick={handleUploadDocument}
                  sx={{ px: 2.5, py: 0.8, borderRadius: '10px', background: G.primary, fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)' } }}>
                  <UploadIcon sx={{ fontSize: 16 }} /> Upload New
                </Box>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {documents.map((doc, i) => (
                  <Box key={doc.id} sx={{
                    display: 'flex', alignItems: 'center', gap: 2, px: 2.5, py: 2,
                    borderRadius: '14px', bgcolor: C.surface, border: `1px solid ${C.glassB}`,
                    transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH, borderColor: `${C.p2}30` },
                    animation: `jSlideIn 0.3s ease both ${0.1 + i * 0.05}s`,
                  }}>
                    <DocIcon sx={{ color: C.p2, fontSize: 22 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>{doc.name}</Typography>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>{doc.type} • Uploaded on {doc.uploadedOn}</Typography>
                    </Box>
                    <StatusBadge label={doc.status} color={doc.status === 'Verified' ? C.emerald : C.amber} bg={doc.status === 'Verified' ? C.greenBg : C.amberBg} />
                    <Box onClick={() => showMsg(`Opening ${doc.name}...`, 'info')} sx={{ color: C.p2, cursor: 'pointer', '&:hover': { color: C.sky } }}>
                      <ViewIcon sx={{ fontSize: 20 }} />
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          )}
        </GlassCard>
      </Box>

      {/* ─── Snackbar ─── */}
      {snackbar.open && (
        <Box sx={{
          position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 1400,
          px: 3, py: 1.5, borderRadius: '14px', animation: 'jScaleIn 0.3s ease both',
          background: snackbar.severity === 'error' ? `${C.red}20` : snackbar.severity === 'warning' ? `${C.amber}20` : snackbar.severity === 'info' ? `${C.p2}20` : `${C.emerald}20`,
          border: `1px solid ${snackbar.severity === 'error' ? C.red : snackbar.severity === 'warning' ? C.amber : snackbar.severity === 'info' ? C.p2 : C.emerald}30`,
          backdropFilter: 'blur(16px)', display: 'flex', alignItems: 'center', gap: 2,
        }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text }}>{snackbar.message}</Typography>
          <Box onClick={() => setSnackbar({ ...snackbar, open: false })} sx={{ cursor: 'pointer', color: C.text3, '&:hover': { color: C.text } }}><CloseIcon sx={{ fontSize: 18 }} /></Box>
        </Box>
      )}
    </PageWrapper>
  );
}
