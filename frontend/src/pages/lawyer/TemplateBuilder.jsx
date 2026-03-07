import { useState } from 'react'
import { Box, Typography, Grid, TextField, MenuItem, Switch, IconButton, Snackbar, Alert, CircularProgress } from '@mui/material'
import {
  Gavel, Description, ContentCopy, Download, Save, AutoAwesome
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader } from './lawyerTheme'

const TEMPLATES = [
  { id: 'bail', label: 'Bail Application', icon: <Gavel sx={{ fontSize: 16 }} /> },
  { id: 'affidavit', label: 'Affidavit', icon: <Description sx={{ fontSize: 16 }} /> },
  { id: 'vakalathnama', label: 'Vakalathnama', icon: <Description sx={{ fontSize: 16 }} /> },
  { id: 'rent', label: 'Rent Agreement', icon: <Description sx={{ fontSize: 16 }} /> },
  { id: 'petition', label: 'Writ Petition', icon: <Gavel sx={{ fontSize: 16 }} /> },
]

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text, borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB }, '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
  },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
}

/* ───────── Template generators ───────── */
const generateBail = (f) => `IN THE COURT OF ${(f.courtName || '________').toUpperCase()}

BAIL APPLICATION NO. _________ OF ${new Date().getFullYear()}

IN RE:
${f.clientName || '________'} ……… Applicant/Accused
VERSUS
State of _________ ……… Respondent

BAIL APPLICATION UNDER SECTION 439 OF Cr.P.C.

MOST RESPECTFULLY SHOWETH:

1. That the applicant ${f.clientName || '________'} has been arrested in connection with FIR No. ${f.caseNumber || '________'} registered at Police Station _________, under Section(s) _________ of the Indian Penal Code.

2. That the applicant is innocent and has been falsely implicated in the present case.

3. GROUNDS FOR BAIL:
${f.grounds || '(a) The applicant is not a flight risk.\n(b) The applicant has deep roots in the community.\n(c) There is no likelihood of the applicant tampering with evidence.'}

4. That the applicant undertakes to cooperate with the investigation and shall not tamper with the evidence or influence the witnesses.

5. That the applicant is ready to furnish bail bonds and sureties as deemed fit by this Hon'ble Court.

PRAYER:
It is, therefore, most respectfully prayed that this Hon'ble Court may graciously be pleased to grant regular/anticipatory bail to the applicant in the interest of justice.

AND FOR THIS ACT OF KINDNESS, THE APPLICANT SHALL EVER PRAY.

Place: _________
Date: ${new Date().toLocaleDateString('en-IN')}

${f.clientName || '________'}
(Through Counsel)

${f.digitalSignature ? `[Digitally Signed]\nAdvocate: ________\nBar Council ID: ________` : 'Advocate for the Applicant'}`

const generateAffidavit = (f) => `AFFIDAVIT

I, ${f.clientName || '________'}, ${f.fatherName ? `S/o / D/o ${f.fatherName}, ` : ''}aged about _____ years, resident of ${f.address || '________'}, do hereby solemnly affirm and declare as under:

1. That I am the deponent herein and am competent to swear this affidavit.

2. That the facts stated herein are true and correct to the best of my knowledge and belief.

3. ${f.grounds || 'That I make this affidavit for the purpose of ________.'}

VERIFICATION:

Verified at _________ on this ${new Date().toLocaleDateString('en-IN')} that the contents of the above affidavit are true and correct to the best of my knowledge and belief and nothing material has been concealed therefrom.

DEPONENT

${f.digitalSignature ? `[Digitally Signed]\n${f.clientName || '________'}` : '(Signature of Deponent)'}`

const generateVakalathnama = (f) => `VAKALATHNAMA

IN THE ${(f.courtName || '________').toUpperCase()}

Case No.: ${f.caseNumber || '________'}

${f.clientName || '________'} ……… Plaintiff/Petitioner/Appellant
VERSUS
${f.respondentName || '________'} ……… Defendant/Respondent

I/We, ${f.clientName || '________'}, the above named Plaintiff/Petitioner/Appellant, do hereby appoint and retain Advocate _________, Enrollment No. _________ as my/our advocate to appear, act and plead in the above matter before:

The ${f.courtName || '________'} and all courts subordinate thereto.

AGREED TERMS:
1. The advocate shall have the authority to act on behalf of the client in all proceedings.
2. The fees and charges shall be as mutually agreed.
3. This Vakalathnama shall remain in force until revoked.

Accepted:

Client: ${f.clientName || '________'}
${f.digitalSignature ? '[Digitally Signed]' : '(Signature)'}

Date: ${new Date().toLocaleDateString('en-IN')}
Place: _________`

const generateRent = (f) => `RENT AGREEMENT

This Rent Agreement is made on ${new Date().toLocaleDateString('en-IN')} at ${f.address || '_________'}.

BETWEEN:
${f.clientName || '________'} (hereinafter called the "LANDLORD")
AND
${f.respondentName || '________'} (hereinafter called the "TENANT")

WHEREAS the Landlord is the owner of the property situated at ${f.address || '_________'} and the Tenant has requested the Landlord to let out the said premises on rent.

NOW THIS AGREEMENT WITNESSETH:

1. TERM: The tenancy shall commence from _________ and shall be for a period of 11 (eleven) months.

2. RENT: The Tenant shall pay a monthly rent of Rs. _________ payable on or before the 5th of every month.

3. SECURITY DEPOSIT: The Tenant has deposited Rs. _________ as security deposit, refundable at the end of tenancy.

4. MAINTENANCE: The Tenant shall maintain the premises in good condition.

5. TERMINATION: Either party may terminate this agreement by giving one month's advance notice.

${f.grounds ? `ADDITIONAL TERMS:\n${f.grounds}\n\n` : ''}IN WITNESS WHEREOF, the parties have signed this agreement on the date first written above.

LANDLORD: ${f.clientName || '________'}
TENANT: ${f.respondentName || '________'}
${f.digitalSignature ? '\n[Digitally Signed by both parties]' : '\n(Signatures of both parties)'}

WITNESSES:
1. _________
2. _________`

const generatePetition = (f) => `IN THE HON'BLE ${(f.courtName || 'HIGH COURT OF ________').toUpperCase()}

WRIT PETITION (CIVIL) NO. _________ OF ${new Date().getFullYear()}

IN THE MATTER OF:
${f.clientName || '________'} ……… Petitioner
VERSUS
${f.respondentName || '________'} ……… Respondent

WRIT PETITION UNDER ARTICLE 226 OF THE CONSTITUTION OF INDIA

TO,
THE HON'BLE CHIEF JUSTICE AND HIS COMPANION JUSTICES OF THE ${(f.courtName || 'HIGH COURT OF _________').toUpperCase()}

THE HUMBLE PETITION OF THE PETITIONER ABOVE NAMED:

MOST RESPECTFULLY SHOWETH:

1. That this petition is being filed under Article 226 of the Constitution of India for the issuance of an appropriate writ, order or direction.

2. That the petitioner ${f.clientName || '________'} is a citizen of India and is aggrieved by the action/inaction of the respondent.

3. GROUNDS:
${f.grounds || '(a) That the action of the respondent is arbitrary and violative of Article 14 of the Constitution.\n(b) That the petitioner has no other efficacious remedy.'}

4. That the petitioner has not filed any other petition before this Hon'ble Court or any other Court on the same cause of action.

PRAYER:
In the premises, it is most respectfully prayed that this Hon'ble Court may graciously be pleased to:
(a) Issue an appropriate writ/order/direction;
(b) Grant such other relief as this Hon'ble Court may deem fit and proper.

AND FOR THIS ACT OF KINDNESS, THE PETITIONER SHALL EVER PRAY.

Place: _________
Date: ${new Date().toLocaleDateString('en-IN')}

${f.clientName || '________'}
(Through Counsel)

${f.digitalSignature ? `[Digitally Signed]\nAdvocate: ________\nBar Council ID: ________` : 'Advocate for the Petitioner'}`

const generators = { bail: generateBail, affidavit: generateAffidavit, vakalathnama: generateVakalathnama, rent: generateRent, petition: generatePetition }

/* ───────── Component ───────── */
export default function TemplateBuilder() {
  const [template, setTemplate] = useState('bail')
  const [fields, setFields] = useState({ clientName: '', respondentName: '', courtName: '', caseNumber: '', grounds: '', address: '', fatherName: '', digitalSignature: false })
  const [output, setOutput] = useState('')
  const [generating, setGenerating] = useState(false)
  const [toast, setToast] = useState({ open: false, msg: '', sev: 'success' })

  const set = (k, v) => setFields(p => ({ ...p, [k]: v }))

  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => { setOutput(generators[template](fields)); setGenerating(false) }, 800)
  }

  const copy = () => { navigator.clipboard.writeText(output); setToast({ open: true, msg: 'Copied', sev: 'success' }) }
  const download = () => {
    const b = new Blob([output], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(b)
    a.download = `${template}-${Date.now()}.txt`
    a.click()
    setToast({ open: true, msg: 'Downloaded', sev: 'success' })
  }

  return (
    <Box>
      <SectionHeader label="Drafting" title="Legal Template Builder" />

      <Grid container spacing={2}>
        {/* Left — Controls */}
        <Grid item xs={12} md={5}>
          {/* Template Selector */}
          <GlassCard sx={{ p: 2, mb: 2 }} delay={0.1}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Template Type</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {TEMPLATES.map(t => (
                <Box key={t.id} onClick={() => setTemplate(t.id)} sx={{
                  px: 1.5, py: 0.7, borderRadius: '10px', cursor: 'pointer',
                  bgcolor: template === t.id ? C.violetBg : C.surface,
                  border: `1px solid ${template === t.id ? `${C.p2}50` : 'transparent'}`,
                  display: 'flex', alignItems: 'center', gap: 0.6, transition: 'all 0.2s',
                  '&:hover': { bgcolor: C.surfaceH },
                }}>
                  <Box sx={{ color: template === t.id ? C.p2 : C.text3 }}>{t.icon}</Box>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: template === t.id ? C.p2 : C.text2 }}>{t.label}</Typography>
                </Box>
              ))}
            </Box>
          </GlassCard>

          {/* Form Fields */}
          <GlassCard sx={{ p: 2, mb: 2 }} delay={0.15} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Case Details</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <TextField label="Client / Petitioner Name" size="small" fullWidth sx={inputSx} value={fields.clientName} onChange={e => set('clientName', e.target.value)} />
              <TextField label="Respondent Name" size="small" fullWidth sx={inputSx} value={fields.respondentName} onChange={e => set('respondentName', e.target.value)} />
              <TextField label="Court Name" size="small" fullWidth sx={inputSx} value={fields.courtName} onChange={e => set('courtName', e.target.value)} />
              <TextField label="Case Number" size="small" fullWidth sx={inputSx} value={fields.caseNumber} onChange={e => set('caseNumber', e.target.value)} />
              {(template === 'affidavit') && <TextField label="Father's Name" size="small" fullWidth sx={inputSx} value={fields.fatherName} onChange={e => set('fatherName', e.target.value)} />}
              {(template === 'rent' || template === 'affidavit') && <TextField label="Address" size="small" fullWidth sx={inputSx} value={fields.address} onChange={e => set('address', e.target.value)} />}
              <TextField label="Grounds / Special Clauses" size="small" fullWidth multiline rows={3} sx={inputSx} value={fields.grounds} onChange={e => set('grounds', e.target.value)} />
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>Digital Signature</Typography>
                <Switch checked={fields.digitalSignature} onChange={(_, v) => set('digitalSignature', v)}
                  sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: C.p2 }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: C.p2 } }} />
              </Box>
            </Box>

            {/* Generate */}
            <Box onClick={!generating ? handleGenerate : undefined} sx={{
              mt: 2, px: 3, py: 1.2, borderRadius: '12px', cursor: 'pointer',
              background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1,
              transition: 'all 0.3s', '&:hover': { transform: 'translateY(-1px)' },
            }}>
              {generating ? <CircularProgress size={18} sx={{ color: '#fff' }} /> : <AutoAwesome sx={{ fontSize: 18, color: '#fff' }} />}
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: '#fff' }}>
                {generating ? 'Generating…' : 'Generate Document'}
              </Typography>
            </Box>
          </GlassCard>
        </Grid>

        {/* Right — Preview */}
        <Grid item xs={12} md={7}>
          <GlassCard sx={{ p: 0 }} delay={0.2} hover={false}>
            {/* Toolbar */}
            <Box sx={{ px: 2.5, py: 1.5, borderBottom: `1px solid ${C.glassB}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text }}>Document Preview</Typography>
              {output && (
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <IconButton onClick={copy} sx={{ color: C.p2 }}><ContentCopy sx={{ fontSize: 16 }} /></IconButton>
                  <IconButton onClick={download} sx={{ color: C.p2 }}><Download sx={{ fontSize: 16 }} /></IconButton>
                  <IconButton onClick={() => setToast({ open: true, msg: 'Saved to drafts', sev: 'success' })} sx={{ color: C.p2 }}><Save sx={{ fontSize: 16 }} /></IconButton>
                </Box>
              )}
            </Box>

            {/* Paper */}
            <Box sx={{ p: 3, display: 'flex', justifyContent: 'center' }}>
              <Box sx={{
                width: '100%', maxWidth: 580, minHeight: 700, p: 5, borderRadius: '6px',
                backgroundColor: '#fefefe', color: '#111', boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
                fontFamily: `'Times New Roman', serif`, fontSize: '0.85rem', lineHeight: 1.8,
                whiteSpace: 'pre-wrap', overflowWrap: 'break-word',
              }}>
                {output || (
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#bbb' }}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.85rem' }}>Select a template and generate to preview</Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </GlassCard>
        </Grid>
      </Grid>

      <Snackbar open={toast.open} autoHideDuration={2000} onClose={() => setToast({ ...toast, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={toast.sev} sx={{ fontFamily: FF }}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  )
}
