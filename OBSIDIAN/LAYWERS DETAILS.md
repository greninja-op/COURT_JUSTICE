

### 1. The "Official" Data (For Verification)

These are the fields you **must** collect to verify they are real lawyers.

- **Enrollment Number (The "ID Card"):**
    
    - _Format:_ `StateCode / Number / Year`
        
    - _Example:_ `MAH/2345/2018` (Maharashtra / Reg No 2345 / Year 2018)
        
    - _Validation:_ You can verify this against State Bar Council websites.
        
- **Bar Council State:** (e.g., Bar Council of Delhi, Bar Council of Kerala)
    
- **AIBE Certificate (COP Number):**
    
    - _Context:_ Every lawyer must pass the "All India Bar Exam" to practice permanently. They get a **Certificate of Practice (COP)**.
        
    - _Why you need it:_ Without a valid COP, they technically cannot argue in court.
        
- **Seniority Level (The Hierarchy):**
    
    - **Advocate:** The standard lawyer.
        
    - **Senior Advocate:** A prestigious title given by High Courts/Supreme Court to experts. They wear a different gown (with a flap on the back) and **cannot** file cases directly (they must be hired _through_ another lawyer).
        
    - **Advocate-on-Record (AOR):** (Specific to Supreme Court) Only these lawyers can file cases in the Supreme Court.
        

### 2. The "Functional" Data (For Search & Hiring)

Civilians don't search for "Advocate on Record"; they search for "Someone to save me from jail." You need to map their official role to user-friendly "Tags."

|**User Role (Civilian Term)**|**Official Legal Term**|**App Tag (Database Field)**|
|---|---|---|
|**"Defense Lawyer"**|Advocate (Criminal Side)|`specialization: criminal_defense`|
|**"Public Prosecutor"**|Public Prosecutor (Govt Appointed)|`role: public_prosecutor`|
|**"Petty Case Lawyer"**|Advocate (Civil/Summary Trial)|`specialization: civil_disputes`|
|**"Family Lawyer"**|Advocate (Matrimonial)|`specialization: family_law`|
|**"Corporate Lawyer"**|Legal Consultant / Solicitor|`specialization: corporate_compliance`|

### 3. Verification Document Checklist (For Upload)

To prevent fakes, ask them to upload these scans during registration (your **Registry Service** will process these):

1. **State Bar Council ID Card:** (Green/Red card with their photo and signature).
    
2. **COP (Certificate of Practice):** Proof they passed the exam.
    
3. **Vakalatnama Sample:** A blank legal power of attorney form with their official seal/stamp (helps you digitize their signature later).
    

---

### 4. Designing the "Lawyer Profile" JSON

Here is how you should structure the data object for a lawyer in your database (MongoDB/SQL):

JSON

```
{
  "lawyer_id": "L-2024-8899",
  "full_name": "Adv. Melbin KS",
  "official_credentials": {
    "enrollment_number": "KER/1002/2019",
    "bar_council": "Bar Council of Kerala",
    "status": "ACTIVE", // Verified against official API
    "designation": "Advocate" // or "Senior Advocate"
  },
  "practice_details": {
    "primary_court": "High Court of Kerala",
    "other_courts": ["Ernakulam District Court", "Perumbavoor Magistrate Court"],
    "experience_years": 6,
    "specializations": ["Criminal Defense", "Cyber Law"]
  },
  "pricing_model": {
    "consultation_fee": 1500, // INR
    "appearance_fee": 5000, // Per court hearing
    "pro_bono": true // Willing to take free cases for poor?
  },
  "verification_status": "VERIFIED"
}
```

### 5. A Unique Feature Idea: "The Junior System"

In India, Senior lawyers rarely type petitions. They have **Juniors**.

- **App Feature:** Allow a "Senior Lawyer" to create sub-accounts for "Junior Associates."
    
- _Why:_ The Senior gets the case, but assigns the "Research" task to the Junior inside your app.
    

Next Step:

Now that we have the Lawyer and Court processes defined, we need to connect them to the Civilian.

Would you like to design the "Civilian Dashboard"? (e.g., How does a normal person see their case status without getting confused by legal jargon?)