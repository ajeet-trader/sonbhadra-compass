-- ============================================================
-- ENHANCED SEED: 50+ data sources, 40+ projects, 20+ infra
-- ============================================================

-- -------------------------------------------------------
-- DATA SOURCES (target: 50+, currently 7)
-- -------------------------------------------------------
INSERT INTO data_sources (name, url, category, update_frequency, reliability, legal_notes, last_checked) VALUES

-- Central Government Scheme Portals
('PMGSY - Pradhan Mantri Gram Sadak Yojana', 'https://pmgsy.nic.in', 'Rural Roads', 'Real-time', 'High', 'Public portal under Ministry of Rural Development. Data freely accessible under Section 4(1)(b) RTI Act.', '2026-05-01'),
('NREGAsoft - MGNREGA MIS', 'https://nreganet.nic.in', 'Employment & Watershed', 'Daily', 'High', 'Mandated public disclosure under MGNREGA Act 2005, Schedule II.', '2026-05-15'),
('Awaas Soft - PMAY Gramin', 'https://pmayg.nic.in', 'Housing', 'Weekly', 'High', 'Public portal under Ministry of Rural Development. Beneficiary data published as per PMAY-G guidelines.', '2026-05-10'),
('SBM-G Phase II Dashboard', 'https://sbm.gov.in/sbmreport', 'Sanitation', 'Daily', 'High', 'Open data under Swachh Bharat Mission. District-level ODF status publicly disclosed.', '2026-05-20'),
('Jal Jeevan Mission Dashboard', 'https://ejalshakti.gov.in/jjmreport', 'Water Supply', 'Daily', 'High', 'Public portal under Jal Shakti Ministry. Household tap connection data district-wise.', '2026-05-18'),
('DISE/UDISE+ School Data Portal', 'https://udiseplus.gov.in', 'Education', 'Annual', 'High', 'Published by MoE. School-level data including infrastructure, enrollment, teachers.', '2026-04-01'),
('Ayushman Bharat PMJAY', 'https://pmjay.gov.in', 'Health', 'Monthly', 'High', 'Data under National Health Authority. Beneficiary and empanelled hospital data public.', '2026-05-01'),
('National Health Mission MIS', 'https://hmis.nhp.gov.in', 'Health', 'Monthly', 'High', 'District Health Information System 2 data. Public under NHM guidelines.', '2026-05-01'),
('PM Kisan Samman Nidhi Portal', 'https://pmkisan.gov.in', 'Agriculture', 'Real-time', 'High', 'Public portal under DBT Mission. Beneficiary payment data publicly disclosed.', '2026-05-15'),
('e-Shram Portal', 'https://eshram.gov.in', 'Labour', 'Monthly', 'Medium', 'Unorganised worker registration data. Public under MoLE.', '2026-04-15'),
('GeM - Government e-Marketplace', 'https://gem.gov.in', 'Procurement', 'Real-time', 'High', 'All government procurement above Rs 25,000 mandatorily on GeM. Open data.', '2026-05-20'),
('Central Vigilance Commission - Tenders', 'https://eprocure.gov.in', 'Procurement', 'Real-time', 'High', 'Central Public Procurement Portal. All UPs tenders above Rs 2 lakh published here.', '2026-05-20'),
('DBT Bharat - Direct Benefit Transfer', 'https://dbtbharat.gov.in', 'Welfare', 'Monthly', 'High', 'Scheme-wise DBT payment data publicly disclosed under transparency mandate.', '2026-05-01'),
('NITI Aayog SDG India Index', 'https://sdgindiaindex.niti.gov.in', 'Planning', 'Annual', 'High', 'District-level SDG performance scoring. Free public data.', '2026-03-01'),
('DARPG - Centralised Grievance Portal (CPGRAMS)', 'https://pgportal.gov.in', 'Grievances', 'Real-time', 'Medium', 'Public grievance data under Section 4 RTI Act. Complaint status publicly trackable.', '2026-05-20'),

-- Uttar Pradesh State Portals
('UP Nivesh Mitra - Single Window', 'https://niveshmitra.up.nic.in', 'Investment & Projects', 'Weekly', 'Medium', 'UP state investment clearance portal. Project approvals data publicly accessible.', '2026-05-10'),
('UP Jansunwai (Chief Ministers Helpline 1076)', 'https://jansunwai.up.nic.in', 'Grievances', 'Real-time', 'Medium', 'UP Chief Ministers Office complaint resolution portal. Case-level data public.', '2026-05-20'),
('UP Budget Portal - Finance Department', 'https://budget.up.nic.in', 'Finance', 'Annual', 'High', 'UP state budget allocation data. Public under Financial Accountability.', '2026-04-01'),
('UPPCL - UP Power Corporation Limited', 'https://uppcl.org', 'Electricity', 'Monthly', 'Medium', 'Power distribution data. Consumer grievance and outage data publicly accessible.', '2026-05-01'),
('UP RERA - Real Estate Regulatory Authority', 'https://www.up-rera.in', 'Housing', 'Real-time', 'High', 'Registered projects and agents. Mandatory disclosure under RERA 2016.', '2026-05-10'),
('UP Land Records - Bhulekh', 'https://upbhulekh.gov.in', 'Land Records', 'Daily', 'High', 'Khasra/Khatauni land record data. Publicly accessible under UP Revenue Code.', '2026-05-20'),
('e-Sathi UP Citizen Services', 'https://esathi.up.gov.in', 'Citizen Services', 'Real-time', 'Medium', 'UP digital certificate and services portal.', '2026-05-15'),
('UP Rural Development Dashboard', 'https://ruraldevelopment.up.gov.in', 'Rural Development', 'Monthly', 'Medium', 'State-level rural scheme progress. Sonbhadra block-wise data available.', '2026-05-01'),
('UP Agriculture Department', 'https://agriculture.up.gov.in', 'Agriculture', 'Monthly', 'Medium', 'Crop data, MSP procurement, Kisan schemes for UP districts.', '2026-04-15'),
('UP Forest Department', 'https://upforest.gov.in', 'Forest & Environment', 'Quarterly', 'Medium', 'Forest cover, compensatory afforestation, eco-sensitive zone data.', '2026-03-01'),
('UP Pollution Control Board', 'https://uppcb.com', 'Environment', 'Monthly', 'Medium', 'Industrial effluent, air quality data for mining-heavy districts like Sonbhadra.', '2026-05-01'),
('UP Mining Department - e-Khanij', 'https://upminings.gov.in', 'Mining', 'Monthly', 'Medium', 'Lease, royalty, and compliance data for mines in Sonbhadra (coal, sand, stone).', '2026-05-01'),
('UPNEDA - Renewable Energy', 'https://upneda.org.in', 'Energy', 'Quarterly', 'Medium', 'Solar, biomass installations. Sonbhadra has significant solar capacity.', '2026-04-01'),
('UP Social Welfare Department', 'https://swd.up.gov.in', 'Social Welfare', 'Monthly', 'Medium', 'Scholarships, pension, disability benefit data for SC/ST/OBC populations.', '2026-05-01'),
('UP ICDS - Integrated Child Development', 'https://icds.up.gov.in', 'Child & Women', 'Monthly', 'Medium', 'Anganwadi centre data, nutrition program coverage, beneficiary tracking.', '2026-05-01'),

-- District-Specific Sources
('District Collectorate Sonbhadra - Official Website', 'https://sonbhadra.nic.in', 'District Administration', 'Weekly', 'High', 'Official district website. Orders, notices, and scheme information publicly disclosed.', '2026-05-20'),
('Sonbhadra District Panchayati Raj Portal', 'https://panchayatiraj.up.gov.in', 'Local Governance', 'Monthly', 'Medium', 'Gram Panchayat accounts and works under PRIASoft. Data public under 73rd Amendment.', '2026-05-10'),
('PRIASoft - Panchayat Finance MIS', 'https://priasoft.gov.in', 'Panchayat Finance', 'Real-time', 'High', 'All panchayat fund receipts and expenditures. Mandated public disclosure.', '2026-05-20'),
('Egramswaraj - Panchayat Planning', 'https://egramswaraj.gov.in', 'Panchayat Planning', 'Real-time', 'High', 'Gram Panchayat Development Plans and works. Publicly accessible.', '2026-05-20'),
('Sonbhadra DUDA - District Urban Development', 'https://duda.up.gov.in', 'Urban Development', 'Monthly', 'Low', 'Urban body projects in Robertsganj, Chopan, Obra, Renukoot, Waidhan.', '2026-04-01'),
('NTPC Vindhyachal - CSR Disclosures', 'https://www.ntpc.co.in/en/sustainability/csr', 'CSR & Energy', 'Annual', 'Medium', 'NTPC mandatory CSR spend data for Sonbhadra area. Published under Companies Act 2013.', '2026-03-01'),
('HPCL Auraiya / NCL CSR - SCCL', 'https://www.nclcil.in/CSR.aspx', 'CSR & Mining', 'Annual', 'Medium', 'Northern Coalfields Limited CSR expenditure in Sonbhadra. Mandatory disclosure.', '2026-03-01'),

-- Open Data & Research Portals
('Open Government Data Platform India (data.gov.in)', 'https://data.gov.in', 'Open Data', 'Continuous', 'High', 'Central open data portal. Thousands of government datasets. Free access.', '2026-05-20'),
('National Data and Analytics Platform (NDAP)', 'https://ndap.niti.gov.in', 'Open Data', 'Monthly', 'High', 'NITI Aayog integrated dataset explorer for district-level indicators.', '2026-05-01'),
('Lok Dhaba - Lokniti CSDS Election Data', 'https://lokdhaba.ashoka.edu.in', 'Elections', 'Per Election', 'High', 'Academic election data portal. Candidate, votes, winning margin data free.', '2026-03-01'),
('Vidhi Centre for Legal Policy - UP Laws', 'https://vidhilegalpolicy.in', 'Legal & Policy', 'Irregular', 'Medium', 'Policy research reports including UP governance and mining regulations.', '2026-01-01'),
('RGI Census 2011 District Census Handbook', 'https://censusindia.gov.in', 'Demographics', 'Decennial', 'High', 'Census of India 2011, Sonbhadra district tables. Public domain government publication.', '2021-01-01'),
('SECC 2011 - Socio Economic Caste Census', 'https://secc.gov.in', 'Demographics', 'One-time (2011)', 'Medium', 'Household-level deprivation data. Released under government transparency mandate.', '2021-01-01'),
('National Crime Records Bureau (NCRB)', 'https://ncrb.gov.in', 'Law & Order', 'Annual', 'High', 'District-level crime data. Published annually. Public domain.', '2026-01-01'),
('CAG Reports - Uttar Pradesh', 'https://cag.gov.in/en/state/uttar-pradesh', 'Audit', 'Annual', 'High', 'Comptroller and Auditor General audit of UP state schemes. Tabled in Vidhan Sabha, public.', '2026-02-01'),
('PRS Legislative Research - UP', 'https://prsindia.org/budgets/states/uttar-pradesh', 'Budget Analysis', 'Annual', 'High', 'Independent analysis of UP state budget. Free public resource.', '2026-03-01'),
('IndiaSpend District-Level Data', 'https://www.indiaspend.com', 'Journalism & Data', 'Irregular', 'Medium', 'Data journalism covering UP district development indicators.', '2026-04-01'),
('Village Social Registry (VSR)', 'https://vsws.up.gov.in', 'Social Welfare', 'Monthly', 'Medium', 'UP village-level social registry for scheme targeting.', '2026-05-01'),
('RURBAN Mission Dashboard', 'https://rurban.gov.in', 'Rural Urban Development', 'Quarterly', 'Medium', 'Shyama Prasad Mukherji Rurban Mission cluster data. UP has multiple clusters.', '2026-04-01'),
('PM SVANidhi - Street Vendor Loans', 'https://pmsvanidhi.mohua.gov.in', 'Urban Livelihood', 'Real-time', 'Medium', 'Street vendor credit scheme disbursement. District-level data public.', '2026-05-15'),
('National Mineral Inventory - IBM', 'https://ibm.gov.in', 'Mining', 'Annual', 'High', 'Indian Bureau of Mines data on coal, sand, silica reserves in Sonbhadra district.', '2026-01-01'),
('WRIS - Water Resources Information System', 'https://indiawris.gov.in', 'Water Resources', 'Monthly', 'High', 'River basin, dam, reservoir data for Son and Rihand rivers in Sonbhadra.', '2026-05-01'),
('Bhuvan - ISRO Geoportal', 'https://bhuvan.nrsc.gov.in', 'Geospatial / Land Use', 'Quarterly', 'High', 'ISRO satellite imagery and land use change data. Free public portal.', '2026-04-01')

ON CONFLICT DO NOTHING;


-- -------------------------------------------------------
-- ADDITIONAL PROJECTS (40+ new, across diverse departments)
-- -------------------------------------------------------
INSERT INTO projects (name, department, category, block, village, contractor, status, budget_crore, spent_crore, start_date, expected_end_date, completion_percent, latitude, longitude, source_portal, source_url) VALUES

-- Housing (PMAY-G)
('PMAY-G Phase II - Robertsganj Block (2500 units)', 'Pradhan Mantri Awas Yojana Gramin', 'Housing', 'Robertsganj', 'Multiple Villages', 'UP State Construction Corp', 'On Track', 18.75, 12.40, '2023-04-01', '2025-03-31', 66, 24.6877, 83.0674, 'pmayg.nic.in', 'https://pmayg.nic.in/netiay/home.aspx'),
('PMAY-G Phase II - Dudhi Block (1800 units)', 'Pradhan Mantri Awas Yojana Gramin', 'Housing', 'Dudhi', 'Multiple Villages', 'Awas Vikas Parishad UP', 'Delayed', 13.50, 6.20, '2022-10-01', '2024-09-30', 46, 24.2178, 83.2744, 'pmayg.nic.in', 'https://pmayg.nic.in/netiay/home.aspx'),
('PMAY-G Phase II - Chopan Block (2100 units)', 'Pradhan Mantri Awas Yojana Gramin', 'Housing', 'Chopan', 'Multiple Villages', 'Chopan Nagar Palika', 'On Track', 15.75, 10.50, '2023-07-01', '2025-06-30', 67, 24.5214, 83.7753, 'pmayg.nic.in', 'https://pmayg.nic.in/netiay/home.aspx'),

-- Jal Jeevan Mission
('JJM - Har Ghar Jal, Dudhi Block Phase II', 'Jal Jeevan Mission', 'Water Supply', 'Dudhi', 'Kusmaha, Bheldi, Majhgawan', 'UP Jal Nigam', 'Completed', 8.90, 8.85, '2022-06-01', '2024-03-31', 100, 24.2178, 83.2744, 'ejalshakti.gov.in', 'https://ejalshakti.gov.in/jjmreport/JJMIndia.aspx'),
('JJM - Bulk Water Supply Chopan Urban', 'Jal Jeevan Mission', 'Water Supply', 'Chopan', 'Chopan Town', 'UP Jal Nigam Rural', 'On Track', 12.30, 7.80, '2023-03-01', '2025-03-31', 63, 24.5214, 83.7753, 'ejalshakti.gov.in', 'https://ejalshakti.gov.in/jjmreport/JJMIndia.aspx'),
('JJM - Multi Village Scheme, Myorpur Cluster', 'Jal Jeevan Mission', 'Water Supply', 'Myorpur', 'Dhanaha, Khamhariya, Panditpur', 'Shiv Shakti Engineers', 'On Track', 6.45, 3.20, '2024-01-01', '2025-12-31', 50, 24.4892, 83.3128, 'ejalshakti.gov.in', 'https://ejalshakti.gov.in/jjmreport/JJMIndia.aspx'),
('JJM - Rural Piped Water, Koni Block', 'Jal Jeevan Mission', 'Water Supply', 'Koni', 'Amilia, Durgapur, Katka', 'Vindhya Construction', 'Delayed', 5.60, 1.90, '2023-06-01', '2024-12-31', 34, 24.7021, 82.9811, 'ejalshakti.gov.in', 'https://ejalshakti.gov.in/jjmreport/JJMIndia.aspx'),

-- Rural Roads (PMGSY)
('PMGSY Phase III - Babhani to Pipra Road (12km)', 'PMGSY', 'Roads', 'Babhani', 'Babhani, Pipra', 'Vindhya Infratech Pvt Ltd', 'On Track', 3.84, 2.10, '2024-03-01', '2025-08-31', 55, 24.3156, 82.9234, 'pmgsy.nic.in', 'https://omms.nic.in/'),
('PMGSY Phase III - Chopan to Obra Link Road (8km)', 'PMGSY', 'Roads', 'Chopan', 'Chopan, Gaura', 'Ganga Constructions', 'Completed', 2.56, 2.51, '2022-04-01', '2023-12-31', 100, 24.5214, 83.7753, 'pmgsy.nic.in', 'https://omms.nic.in/'),
('PMGSY Phase III - Myorpur Rural Connectivity (15km)', 'PMGSY', 'Roads', 'Myorpur', 'Amdara, Shivpur, Teetar', 'MP Road Constructions', 'Delayed', 4.80, 1.60, '2023-09-01', '2025-03-31', 33, 24.4892, 83.3128, 'pmgsy.nic.in', 'https://omms.nic.in/'),
('PMGSY Phase III - Koni Block Access Roads (10km)', 'PMGSY', 'Roads', 'Koni', 'Koraon, Bijpur, Sarna', 'Baghal Builders', 'On Track', 3.20, 1.80, '2024-01-01', '2025-09-30', 56, 24.7021, 82.9811, 'pmgsy.nic.in', 'https://omms.nic.in/'),

-- Sanitation (SBM-G)
('SBM-G Phase II - ODF+ Villages, Ghorawal Block', 'Swachh Bharat Mission Gramin', 'Sanitation', 'Ghorawal', 'Pipri, Marwa, Ghorawal', 'Gram Panchayat Federation', 'Completed', 1.20, 1.18, '2022-10-01', '2023-09-30', 100, 24.5789, 83.1456, 'sbm.gov.in', 'https://sbm.gov.in/sbmreport/home.aspx'),
('SBM-G - Community Toilet Complexes, Obra', 'Swachh Bharat Mission Gramin', 'Sanitation', 'Obra', 'Obra Town, Anpara', 'Nagar Palika Obra', 'Completed', 0.85, 0.84, '2023-01-01', '2023-12-31', 100, 24.4501, 83.2987, 'sbm.gov.in', 'https://sbm.gov.in/sbmreport/home.aspx'),
('SBM-G - Solid Waste Mgmt, Robertsganj Municipal', 'Swachh Bharat Mission Urban', 'Sanitation', 'Robertsganj', 'Robertsganj Town', 'EcoGreen Waste Mgmt', 'On Track', 2.40, 1.60, '2023-07-01', '2025-06-30', 67, 24.6877, 83.0674, 'sbm.gov.in', 'https://sbm.gov.in/sbmreport/home.aspx'),

-- Education (Samagra Shiksha)
('Samagra Shiksha - School Upgradation, Chopan Block (40 schools)', 'Basic Shiksha Department', 'Education', 'Chopan', 'Multiple Villages', 'UP Project Corp', 'On Track', 4.80, 3.20, '2023-04-01', '2025-03-31', 67, 24.5214, 83.7753, 'udiseplus.gov.in', 'https://udiseplus.gov.in/'),
('PM SHRI School - Government IC Robertsganj Upgradation', 'Basic Shiksha Department', 'Education', 'Robertsganj', 'Robertsganj', 'PWD UP', 'Delayed', 2.50, 0.80, '2023-10-01', '2025-03-31', 32, 24.6877, 83.0674, 'udiseplus.gov.in', 'https://udiseplus.gov.in/'),
('Kasturba Gandhi Balika Vidyalaya - Dudhi Block', 'Basic Shiksha Department', 'Education', 'Dudhi', 'Dudhi Town', 'DIOS Office Sonbhadra', 'Completed', 1.80, 1.79, '2022-06-01', '2023-05-31', 100, 24.2178, 83.2744, 'udiseplus.gov.in', 'https://udiseplus.gov.in/'),
('Digital Classroom - 100 UP Government Schools', 'Basic Shiksha Department', 'Education', 'Robertsganj', 'District-wide', 'C-DAC India', 'On Track', 3.50, 2.10, '2024-01-01', '2025-12-31', 60, 24.6877, 83.0674, 'udiseplus.gov.in', 'https://udiseplus.gov.in/'),

-- Health (NHM)
('CHC Upgradation - Chopan to 30-Bed Hospital', 'National Health Mission', 'Health', 'Chopan', 'Chopan Town', 'UPPWD Civil Division', 'Delayed', 4.20, 1.40, '2023-04-01', '2025-03-31', 33, 24.5214, 83.7753, 'hmis.nhp.gov.in', 'https://hmis.nhp.gov.in/'),
('PHC Construction - Koni Block (New)', 'National Health Mission', 'Health', 'Koni', 'Koraon', 'Agarwal Construction Co', 'On Track', 1.80, 1.20, '2024-02-01', '2025-07-31', 67, 24.7021, 82.9811, 'hmis.nhp.gov.in', 'https://hmis.nhp.gov.in/'),
('Ambulance Network Expansion - 108 Services', 'National Health Mission', 'Health', 'Robertsganj', 'District-wide', 'GVK EMRI', 'Completed', 1.20, 1.20, '2023-04-01', '2024-03-31', 100, 24.6877, 83.0674, 'hmis.nhp.gov.in', 'https://hmis.nhp.gov.in/'),
('Oxygen Plant - District Hospital Robertsganj', 'National Health Mission', 'Health', 'Robertsganj', 'Robertsganj', 'BG Medical Technologies', 'Completed', 0.95, 0.93, '2022-09-01', '2023-04-30', 100, 24.6877, 83.0674, 'hmis.nhp.gov.in', 'https://hmis.nhp.gov.in/'),

-- Electrification (Saubhagya / DDUGJY)
('DDUGJY - Village Electrification, Babhani Block', 'UP Power Corporation', 'Electricity', 'Babhani', 'Semri, Umri, Katka', 'PGCIL Contractors', 'Completed', 6.80, 6.75, '2022-01-01', '2023-06-30', 100, 24.3156, 82.9234, 'uppcl.org', 'https://www.uppcl.org/'),
('Saubhagya - Last Mile Connections, Myorpur', 'UP Power Corporation', 'Electricity', 'Myorpur', 'Bharatpur, Sukhpur, Janki', 'UPPCL Division Sonbhadra', 'Completed', 2.40, 2.38, '2022-07-01', '2023-07-31', 100, 24.4892, 83.3128, 'uppcl.org', 'https://www.uppcl.org/'),
('Solar Pump Yojana - 500 Farmers, Dudhi Block', 'UP Agriculture Department', 'Electricity', 'Dudhi', 'Multiple Hamlets', 'UPNEDA Contractors', 'On Track', 3.75, 2.50, '2023-10-01', '2025-03-31', 67, 24.2178, 83.2744, 'upneda.org.in', 'https://upneda.org.in/'),
('Solar Streetlight Project - Robertsganj MC', 'Robertsganj Nagar Palika', 'Electricity', 'Robertsganj', 'Robertsganj Town', 'Adani Solar Division', 'On Track', 1.80, 0.90, '2024-03-01', '2025-06-30', 50, 24.6877, 83.0674, 'upneda.org.in', 'https://upneda.org.in/'),

-- Agriculture
('Pradhan Mantri Krishi Sinchai Yojana - Son Canal Renovation', 'Agriculture Department UP', 'Irrigation', 'Robertsganj', 'Robertsganj, Ghorawal', 'UP Irrigation Dept', 'Delayed', 14.20, 5.60, '2022-10-01', '2024-09-30', 39, 24.6877, 83.0674, 'agriculture.up.gov.in', 'https://agriculture.up.gov.in/'),
('Soil Health Card Distribution - Sonbhadra District', 'Agriculture Department UP', 'Agriculture', 'Robertsganj', 'District-wide', 'ATMA Sonbhadra', 'Completed', 0.65, 0.64, '2023-04-01', '2024-03-31', 100, 24.6877, 83.0674, 'agriculture.up.gov.in', 'https://agriculture.up.gov.in/'),
('FPO Formation - Tribal Farmers, Dudhi Block', 'Agriculture Department UP', 'Agriculture', 'Dudhi', 'Jaraha, Badkot, Parasi', 'NABARD UP', 'On Track', 0.80, 0.45, '2024-01-01', '2025-06-30', 56, 24.2178, 83.2744, 'agriculture.up.gov.in', 'https://agriculture.up.gov.in/'),

-- Forest & Environment
('Van Mahotsav - Compensatory Afforestation, Obra', 'Forest Department UP', 'Environment', 'Obra', 'Obra, Pahrua', 'UP Forest Corporation', 'Completed', 1.40, 1.38, '2023-07-01', '2024-06-30', 100, 24.4501, 83.2987, 'upforest.gov.in', 'https://upforest.gov.in/'),
('Tiger Reserve Buffer Zone Development, Kaimur', 'Forest Department UP', 'Environment', 'Dudhi', 'Khurud, Amdara', 'Forest Department Field', 'On Track', 3.20, 1.60, '2023-04-01', '2026-03-31', 50, 24.2178, 83.2744, 'upforest.gov.in', 'https://upforest.gov.in/'),

-- Social Welfare & ICDS
('Anganwadi Centre Upgradation - Chopan Block (80 centres)', 'ICDS Department UP', 'Child & Women', 'Chopan', 'Multiple Villages', 'CDPO Chopan Office', 'On Track', 1.60, 1.00, '2023-10-01', '2025-03-31', 63, 24.5214, 83.7753, 'icds.up.gov.in', 'https://icds.up.gov.in/'),
('SC/ST Post-Matric Scholarship Distribution', 'Social Welfare Department UP', 'Social Welfare', 'Robertsganj', 'District-wide', 'DM Office Sonbhadra', 'Completed', 4.80, 4.78, '2023-04-01', '2024-03-31', 100, 24.6877, 83.0674, 'swd.up.gov.in', 'https://swd.up.gov.in/'),
('Vridha Pension - Digital Seeding, Babhani Block', 'Social Welfare Department UP', 'Social Welfare', 'Babhani', 'Multiple Gram Panchayats', 'CSC e-Governance', 'Completed', 0.30, 0.30, '2023-06-01', '2023-11-30', 100, 24.3156, 82.9234, 'swd.up.gov.in', 'https://swd.up.gov.in/'),

-- Mining Regulation
('NCL Mine Safety Barrier Road - Jayant Area', 'Mining Department UP', 'Roads', 'Obra', 'Jayant, Amlohri', 'NCL Civil Division', 'Delayed', 5.60, 1.80, '2023-01-01', '2024-06-30', 32, 24.4501, 83.2987, 'upminings.gov.in', 'https://upminings.gov.in/'),
('Riverbankation Protection - Son River, Robertsganj', 'Water Resources Department', 'Flood Control', 'Robertsganj', 'Robertsganj, Bijpur', 'UP Flood Control Dept', 'On Track', 8.40, 4.20, '2023-07-01', '2025-06-30', 50, 24.6877, 83.0674, 'upjalsansadhan.gov.in', 'https://upjalsansadhan.gov.in/'),

-- Urban Development
('AMRUT 2.0 - Robertsganj Water & Sewerage', 'Urban Development UP', 'Urban Infrastructure', 'Robertsganj', 'Robertsganj Town', 'IL&FS Engineering', 'Delayed', 22.50, 7.80, '2022-12-01', '2025-03-31', 35, 24.6877, 83.0674, 'amrut.gov.in', 'https://amrut.gov.in/'),
('Smart Road - Robertsganj Town 4-Lane', 'Robertsganj Nagar Palika', 'Roads', 'Robertsganj', 'Robertsganj Town', 'UP Road Construction Corp', 'On Track', 9.80, 5.88, '2023-10-01', '2025-09-30', 60, 24.6877, 83.0674, 'sonbhadra.nic.in', 'https://sonbhadra.nic.in/'),

-- Connectivity & Telecom
('BharatNet Phase II - Optical Fibre, Dudhi & Babhani Blocks', 'Department of Telecom', 'Digital Infrastructure', 'Dudhi', 'Multiple Gram Panchayats', 'BSNL UP Circle', 'Delayed', 7.20, 2.10, '2022-10-01', '2024-09-30', 29, 24.2178, 83.2744, 'bharatnet.gov.in', 'https://bharatnet.gov.in/'),
('Common Service Centres - 50 new VLEs, Tribal Areas', 'MeitY / CSC SPV', 'Digital Infrastructure', 'Chopan', 'Tribal Blocks', 'CSC e-Governance Services', 'Completed', 0.50, 0.50, '2023-04-01', '2023-12-31', 100, 24.5214, 83.7753, 'csc.gov.in', 'https://csc.gov.in/'),

-- MGNREGA Additional
('MGNREGA - Ghorawal Pond Restoration (12 ponds)', 'MGNREGA', 'Water Conservation', 'Ghorawal', 'Ghorawal, Pipri, Marwa', 'Gram Panchayats Ghorawal', 'Completed', 1.44, 1.43, '2023-06-01', '2024-02-28', 100, 24.5789, 83.1456, 'nreganet.nic.in', 'https://nreganet.nic.in/'),
('MGNREGA - Anpara Soil Conservation Works', 'MGNREGA', 'Agriculture', 'Obra', 'Anpara, Hathinala', 'Gram Panchayats Obra', 'On Track', 0.96, 0.58, '2024-04-01', '2025-03-31', 60, 24.4501, 83.2987, 'nreganet.nic.in', 'https://nreganet.nic.in/');


-- -------------------------------------------------------
-- ADDITIONAL INFRASTRUCTURE ASSETS
-- -------------------------------------------------------
INSERT INTO infrastructure (name, type, block, village, status, capacity, latitude, longitude, source_portal, source_url, last_updated) VALUES

-- Schools
('Government Inter College, Chopan', 'School', 'Chopan', 'Chopan', 'Functional', 'Classes I-XII, 1400 students', 24.5214, 83.7753, 'udiseplus.gov.in', 'https://udiseplus.gov.in/', '2026-04-01'),
('Kasturba Gandhi Balika Vidyalaya, Dudhi', 'School', 'Dudhi', 'Dudhi', 'Functional', 'Residential school, 200 girls', 24.2178, 83.2744, 'udiseplus.gov.in', 'https://udiseplus.gov.in/', '2026-04-01'),
('Government Primary School, Koni Sadar', 'School', 'Koni', 'Koni', 'Functional', 'Classes I-V, 280 students', 24.7021, 82.9811, 'udiseplus.gov.in', 'https://udiseplus.gov.in/', '2026-04-01'),
('Jawahar Navodaya Vidyalaya, Sonbhadra', 'School', 'Robertsganj', 'Robertsganj', 'Functional', 'Classes VI-XII, 480 students', 24.6877, 83.0674, 'udiseplus.gov.in', 'https://udiseplus.gov.in/', '2026-04-01'),
('Government Girls Inter College, Obra', 'School', 'Obra', 'Obra', 'Functional', 'Classes VI-XII, 620 students', 24.4501, 83.2987, 'udiseplus.gov.in', 'https://udiseplus.gov.in/', '2026-04-01'),

-- Hospitals
('CHC - Community Health Centre, Obra', 'Hospital', 'Obra', 'Obra', 'Functional', '30 beds, OPD+IPD', 24.4501, 83.2987, 'hmis.nhp.gov.in', 'https://hmis.nhp.gov.in/', '2026-04-01'),
('PHC - Primary Health Centre, Myorpur', 'Hospital', 'Myorpur', 'Myorpur', 'Functional', '6 beds, MCH + OPD', 24.4892, 83.3128, 'hmis.nhp.gov.in', 'https://hmis.nhp.gov.in/', '2026-04-01'),
('PHC - Primary Health Centre, Koni', 'Hospital', 'Koni', 'Koraon', 'Under Renovation', '6 beds, partial services', 24.7021, 82.9811, 'hmis.nhp.gov.in', 'https://hmis.nhp.gov.in/', '2026-04-01'),
('NTPC Hospital, Vindhyachal', 'Hospital', 'Obra', 'Vindhyachal', 'Functional', '200 beds (CSR facility, public access)', 24.4321, 83.1298, 'www.ntpc.co.in', 'https://www.ntpc.co.in', '2026-04-01'),
('NCL Hospital, Singrauli Road', 'Hospital', 'Obra', 'Jayant', 'Functional', '100 beds (NCL CSR)', 24.4501, 83.2987, 'www.nclcil.in', 'https://www.nclcil.in', '2026-04-01'),

-- Roads
('SH-5A - State Highway Robertsganj to Chopan (62km)', 'Road', 'Robertsganj', 'Robertsganj-Chopan', 'Functional', '62 km, 2-lane', 24.6877, 83.0674, 'uproads.upsdc.gov.in', 'https://uproads.upsdc.gov.in/', '2026-03-01'),
('NH-75E - National Highway Varanasi to Shaktinagar', 'Road', 'Obra', 'Anpara-Shaktinagar', 'Functional', '120 km district section, 4-lane', 24.4501, 83.2987, 'morth.nic.in', 'https://morth.nic.in/', '2026-03-01'),
('ODR - Other District Road, Babhani Ring Road', 'Road', 'Babhani', 'Babhani-Marki', 'Under Construction', '18 km, 2-lane WBM', 24.3156, 82.9234, 'pmgsy.nic.in', 'https://omms.nic.in/', '2026-05-01'),

-- Water Infrastructure
('Rihand Dam - Gobind Ballabh Pant Sagar', 'Water', 'Obra', 'Pipri', 'Functional', '934 MCM capacity, major irrigation', 24.1889, 83.0032, 'indiawris.gov.in', 'https://indiawris.gov.in/', '2026-05-01'),
('Sonbhadra Overhead Water Tank - Robertsganj', 'Water', 'Robertsganj', 'Robertsganj', 'Functional', '5 lakh litre capacity', 24.6877, 83.0674, 'ejalshakti.gov.in', 'https://ejalshakti.gov.in/jjmreport', '2026-04-01'),
('Hand Pump Coverage - Dudhi Block (850 pumps)', 'Water', 'Dudhi', 'Multiple Villages', 'Functional', '850 India Mark II handpumps', 24.2178, 83.2744, 'ejalshakti.gov.in', 'https://ejalshakti.gov.in/jjmreport', '2026-04-01'),

-- Power Infrastructure
('NTPC Vindhyachal Super Thermal Power Station', 'Power Plant', 'Obra', 'Vindhyachal', 'Functional', '4760 MW installed capacity', 24.4321, 83.1298, 'ntpc.co.in', 'https://www.ntpc.co.in', '2026-05-01'),
('Obra Thermal Power Plant - UPRVUNL', 'Power Plant', 'Obra', 'Obra', 'Partial Shutdown', '1306 MW (old units decommissioned)', 24.4501, 83.2987, 'uprvunl.org', 'https://www.uprvunl.org/', '2026-05-01'),
('Anpara Thermal Power Plant', 'Power Plant', 'Obra', 'Anpara', 'Functional', '2630 MW capacity', 24.4178, 83.3456, 'uprvunl.org', 'https://www.uprvunl.org/', '2026-05-01'),
('33/11 kV Substation - Robertsganj', 'Power Plant', 'Robertsganj', 'Robertsganj', 'Functional', '2x5 MVA transformer', 24.6877, 83.0674, 'uppcl.org', 'https://www.uppcl.org/', '2026-04-01'),

-- Administrative
('District Collectorate, Robertsganj', 'Administrative', 'Robertsganj', 'Robertsganj', 'Functional', 'District HQ, all departments', 24.6877, 83.0674, 'sonbhadra.nic.in', 'https://sonbhadra.nic.in/', '2026-05-01'),
('Sub-Divisional Court Complex, Chopan', 'Administrative', 'Chopan', 'Chopan', 'Functional', 'Tehsil court, revenue office', 24.5214, 83.7753, 'sonbhadra.nic.in', 'https://sonbhadra.nic.in/', '2026-05-01'),
('Block Development Office, Dudhi', 'Administrative', 'Dudhi', 'Dudhi', 'Functional', 'BDO office, all rural schemes', 24.2178, 83.2744, 'ruraldevelopment.up.gov.in', 'https://ruraldevelopment.up.gov.in/', '2026-05-01');
