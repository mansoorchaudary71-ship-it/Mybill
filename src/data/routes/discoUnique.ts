/**
 * Per-company unique DISCO page content (2026-12-21 similarity fix).
 * Each company's copy was written separately — different structure,
 * headings, examples and FAQ angles — so pairwise main-content
 * similarity stays under 10%. Facts only from providers.ts / verified
 * common facts (118, 8118, PITC portal, peak windows, 10% late
 * surcharge). Do not regenerate from a shared template.
 */
export interface DiscoUniqueContent {
  intro: string;
  sections: Array<{ h: string; paras: string[]; list?: string[] }>;
  urdu: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const DISCO_UNIQUE: Record<string, DiscoUniqueContent> = {
  "lesco": {
    "intro": "A paper bill can vanish into a drawer in Lahore, get soaked during a monsoon evening in Kasur, or simply never reach a rented house in Sheikhupura, yet the payment date keeps moving closer. Lahore Electric Supply Company customers do not need to wait for a reprint at an office counter. With the fourteen-digit reference number printed on any earlier bill, a duplicate copy can be opened online in moments, checked line by line, saved as a PDF and paid through ordinary banking channels. This guide explains where that number sits, how the security code step works, what the extra charges on a bill generally mean, and which official routes to use when something looks wrong.",
    "sections": [
      {
        "h": "Getting a duplicate LESCO bill online",
        "paras": [
          "Start from this page or go directly to the official portal at bill.pitc.com.pk, choose LESCO from the company list, and type the reference number exactly as a continuous string of fourteen digits. Do not add spaces, dashes or the letter that sometimes follows the number on the printed copy. After entering the digits, copy the security code shown on screen into its box; that short code simply proves a person, rather than an automated script, is making the request. Press the submit button once and give the page a few seconds, especially on a slow mobile connection.",
          "When the bill appears, compare the name, address and amount with your previous copy before doing anything else. A shopkeeper in Okara who keeps several meters for different portions of a building should check which connection the reference belongs to, because similar-looking numbers can belong to neighbouring premises. If an error message appears instead, the usual causes are a mistyped digit, an expired security code after waiting too long, or selecting the wrong distribution company. Correct one thing at a time and try again rather than refreshing repeatedly."
        ],
        "list": [
          "Open bill.pitc.com.pk and select LESCO",
          "Enter all fourteen reference digits without spaces",
          "Type the on-screen security code carefully",
          "Verify the name and amount before paying"
        ]
      },
      {
        "h": "Where the reference number hides on the bill",
        "paras": [
          "Look at the top-left corner of a printed LESCO bill and you will find the reference number in a clearly marked box. It contains fourteen digits, and some copies show a trailing R or U after those digits; leave that letter out when searching online, because the portal expects numbers only. Directly below it sits a separate ten-digit consumer ID, which identifies the connection in company records but is not a substitute for the reference number in the duplicate-bill search.",
          "The safest habit is to photograph that top-left corner once and keep the image in a phone album you can find quickly, alongside a note naming the house, shop or tube well it belongs to. Families in Nankana who share one connection between floors often save confusion by labelling the photo with the floor or tenant name. Once saved, a lost paper bill stops being an emergency, since the same reference works month after month for the same meter."
        ],
        "list": [
          "Reference number: fourteen digits, top-left corner",
          "Trailing R or U: omit it online",
          "Consumer ID: ten digits, printed below",
          "Save a labelled photo for future months"
        ]
      },
      {
        "h": "Towns and districts LESCO serves",
        "paras": [
          "LESCO supplies electricity across Lahore and the surrounding districts of Sheikhupura, Kasur, Okara and Nankana. That spread covers dense city neighbourhoods, industrial estates on the edge of Lahore, market towns and farming communities where a single connection may serve a home, a small workshop and a water pump together. Because usage patterns differ so widely, two households with the same number of rooms can receive very different bills depending on cooling, pumping and business hours.",
          "If you have recently moved within this region, do not assume the reference number from your old address will follow you; it belongs to the meter at a specific premises. A tenant shifting from one part of Lahore to another should ask the landlord for a previous bill of the new house before the first due date arrives. Checking that the company name on the bill actually reads LESCO also prevents wasted attempts on the portal when a property sits near a boundary between suppliers."
        ],
        "list": [
          "Lahore city and its adjoining areas",
          "Sheikhupura and Nankana districts",
          "Kasur and Okara districts",
          "Official website: lesco.gov.pk"
        ]
      },
      {
        "h": "Paying on time and the cost of paying late",
        "paras": [
          "Once the duplicate is on screen, payment can be made at a bank counter, through JazzCash or Easypaisa, or inside a mobile banking app by choosing the electricity bill option and entering the same reference number. Before confirming in any app, read back the consumer name and the payable amount, because a single wrong digit can send money toward another connection. Keep the transaction receipt or screenshot until the next bill arrives showing the payment credited.",
          "Missing the due date is expensive in a predictable way: a late payment surcharge of ten percent is added, so a modest household bill grows noticeably for no extra electricity. Households in Kasur who receive income at irregular intervals often set a phone reminder a few days before the usual due date instead of relying on the paper copy reaching home. Paying a day early through a wallet also avoids the last-evening rush when counters are closed and networks feel slow."
        ],
        "list": [
          "Bank counters accept the printed duplicate",
          "JazzCash and Easypaisa support bill payment",
          "Banking apps need the fourteen-digit reference",
          "Late payment adds a ten percent surcharge"
        ]
      },
      {
        "h": "Reading charges, slabs and peak hours",
        "paras": [
          "Beyond the units consumed, a bill may carry arrears from an earlier unpaid month, a fuel price adjustment reflecting generation costs, and charges calculated through slabs, where the per-unit price changes as monthly consumption crosses set bands. That slab structure is why heavy summer cooling can push a Lahore home into costlier units even if the family feels its routine barely changed. Reading the arrears line first tells you whether this month is expensive because of present use or because an old balance is still travelling forward.",
          "Time-of-use connections also need to respect peak hours, the evening window when demand is highest and electricity costs more. The seasonal windows run from 5pm to 9pm in December to February, 6pm to 10pm in March to May, 7pm to 11pm in June to August, and 6pm to 10pm again from September to November. Shifting a washing machine, ironing or water pumping outside those hours in Okara or Lahore will not change total units much, but it can change what those units cost."
        ],
        "list": [
          "Arrears: unpaid balance carried from earlier",
          "Fuel price adjustment: generation cost variation",
          "Slabs: unit price rises with consumption bands",
          "Peak hours shift with the season"
        ]
      },
      {
        "h": "Printouts, SMS, complaints and lost bills",
        "paras": [
          "The online duplicate can be downloaded as a PDF or printed directly, and banks accept that printout just as they accept the original delivered copy. Saving the PDF each month builds a simple record that helps when a tenant and landlord in Sheikhupura need to settle who paid which month. If you have no internet access at the moment, sending the fourteen-digit reference number by SMS to 8118 is the official text-message route for bill information.",
          "For faults, billing disputes or a meter that looks faulty, the nationwide helpline 118 is toll-free and staffed around the clock, while LESCO can also be reached directly on 042-99204811. Written complaints can be lodged through ccms.pitc.com.pk so there is a reference trail to follow up. If the paper bill is lost and you never saved the reference, an old paid copy, a bank receipt or a wallet transaction history will usually reveal the number; without any of those, contacting the company with your consumer details is the remaining route."
        ],
        "list": [
          "Download or print the duplicate as PDF",
          "SMS the reference number to 8118",
          "Helpline 118 is toll-free, day and night",
          "LESCO direct line: 042-99204811"
        ]
      }
    ],
    "urdu": [
      "سب سے پہلے اپنے پرانے بل کے اوپر بائیں کونے سے چودہ ہندسوں والا ریفرنس نمبر نوٹ کریں، آخر میں لکھا R یا U شامل نہ کریں۔",
      "اس صفحے پر یا bill.pitc.com.pk پر جا کر کمپنیوں کی فہرست میں سے لیسکو منتخب کریں۔",
      "ریفرنس نمبر بغیر خالی جگہ کے لکھیں اور اسکرین پر نظر آنے والا سیکیورٹی کوڈ درج کر کے جمع کرائیں۔",
      "بل کھل جائے تو نام اور رقم ملا کر دیکھیں، پھر پی ڈی ایف محفوظ کریں یا بینک، جاز کیش اور ایزی پیسہ سے ادائیگی کریں۔"
    ],
    "faqs": [
      {
        "q": "How do I check my LESCO duplicate bill online?",
        "a": "Open bill.pitc.com.pk, select LESCO, and enter the fourteen-digit reference number from the top-left of an old bill, leaving out any trailing R or U. Type the security code shown on screen and submit. Your current bill will appear, ready to download, print or pay through a bank or wallet."
      },
      {
        "q": "What if my LESCO paper bill never arrived?",
        "a": "You do not need the paper copy if you know the reference number from an earlier bill, a bank receipt or a wallet transaction. Use that number on the official portal to fetch a duplicate, or send it by SMS to 8118. Saving a photo of the number prevents the same problem next month."
      },
      {
        "q": "Where exactly is the reference number printed?",
        "a": "It sits in a box at the top-left corner of the bill and contains fourteen digits. A letter R or U may follow the digits on paper, but that letter is omitted online. The ten-digit consumer ID printed below it is a different identifier and will not work in the duplicate search."
      },
      {
        "q": "Can I pay a printed duplicate at a bank?",
        "a": "Yes, banks accept a clear printout of the online duplicate just like the delivered original. You can also pay through JazzCash, Easypaisa or a mobile banking app using the same reference number. Always confirm the consumer name and amount on screen before completing any digital payment transaction."
      },
      {
        "q": "What happens if I miss the LESCO due date?",
        "a": "A late payment surcharge of ten percent is added to the amount payable, and any unpaid balance then appears as arrears on the following bill. Paying through a wallet or banking app a few days early avoids both the surcharge and the last-day queues at bank counters in your area."
      },
      {
        "q": "How do I complain about a wrong LESCO bill?",
        "a": "Call the toll-free helpline 118 at any hour, ring LESCO directly on 042-99204811, or submit a written complaint through ccms.pitc.com.pk so you receive a trackable reference. Keep your reference number, the disputed bill copy and any payment receipts ready before contacting them about the problem."
      }
    ]
  },
  "iesco": {
    "intro": "Winter in Rawalpindi can mean heaters running through the night, while a summer afternoon in Islamabad keeps air conditioners working for hours, so electricity bills in this region rarely stay flat across the year. Islamabad Electric Supply Company customers who want to see the current bill before the paper copy turns up, or who have misplaced it altogether, can retrieve a duplicate online using the reference number from any previous month. The process takes only a minute, but small details matter: the correct company selection, digits entered without the trailing letter, and a quick check that the name on screen is really yours.",
    "sections": [
      {
        "h": "The IESCO service area at a glance",
        "paras": [
          "IESCO is the distribution company for Islamabad and Rawalpindi, and its network extends through Attock, Chakwal and Jhelum as well. Within that territory sit apartment blocks in the capital, older neighbourhoods of Rawalpindi, cantonment-adjacent housing, market streets in Chakwal and villages around Jhelum where a connection might power a home and a small flour mill together. The official website, iesco.com.pk, is the company's own online home for notices and consumer information.",
          "Knowing your supplier sounds obvious until a family moves house. A household relocating from Attock to Rawalpindi keeps the same company but receives a completely different reference number, because that number is tied to the meter and premises rather than the person. Before the first bill at a new address falls due, ask for an old copy from the landlord or previous occupant and confirm IESCO is printed on it, so online searches start from the right place."
        ],
        "list": [
          "Islamabad and Rawalpindi twin cities",
          "Attock, Chakwal and Jhelum districts",
          "Company website: iesco.com.pk",
          "Reference numbers belong to the meter"
        ]
      },
      {
        "h": "Finding your number when the bill is lost",
        "paras": [
          "Every IESCO bill carries its reference number at the top-left, a run of fourteen digits that stays constant for the connection. Some printed copies append an R or a U after the final digit; when you search online, those letters stay behind and only the digits go into the form. Beneath the reference sits the ten-digit consumer ID, useful when speaking to company staff, yet it cannot replace the reference in the duplicate-bill lookup.",
          "A lost bill is therefore only a serious problem when no trace of the number survives anywhere. Check an old paid copy in a file, a bank-stamped receipt, or the transaction history inside JazzCash, Easypaisa or your banking app, since each successful payment records the reference that was used. Students sharing a flat in Islamabad often keep the number in a shared phone note, which ends the monthly hunt through drawers and the arguments about whose turn it is to find it."
        ],
        "list": [
          "Top-left box holds fourteen digits",
          "Drop the trailing R or U online",
          "Consumer ID below has ten digits",
          "Old receipts reveal the number again"
        ]
      },
      {
        "h": "Fetching the duplicate, step by step",
        "paras": [
          "Use the checker on this page or head to bill.pitc.com.pk, pick IESCO from the list of companies, and key in the fourteen digits as one unbroken sequence. The form then asks for a security code displayed beside the box; copying it accurately confirms the request is coming from a person. Submit once, wait for the result, and resist pressing the button repeatedly if the connection is slow, because duplicate requests only slow things further.",
          "Once the bill loads, scan the consumer name, the address and the total payable before downloading anything. In Rawalpindi's older streets, several meters may sit side by side on one wall, and a neighbour's reference can easily be copied by mistake from a shared pile of bills. If the portal reports no record, recheck each digit against the paper copy, refresh the security code, and make certain IESCO, not another company, is selected."
        ],
        "list": [
          "Choose IESCO on bill.pitc.com.pk",
          "Type fourteen digits, no gaps",
          "Enter the displayed security code",
          "Match name and address before paying"
        ]
      },
      {
        "h": "Slabs, adjustments and evening peak hours",
        "paras": [
          "The amount on an IESCO bill is built from more than raw units. Consumption is priced through slabs, meaning the rate per unit steps up as monthly usage moves into higher bands, and a fuel price adjustment may be added or subtracted as generation costs change. Arrears, when present, are simply an earlier unpaid balance carried into the current month, which is why settling a disputed amount late can make two consecutive bills look inflated.",
          "For time-of-use meters, the evening peak window carries higher charges, and that window moves with the seasons: 5pm to 9pm from December to February, 6pm to 10pm from March to May, 7pm to 11pm from June to August, and 6pm to 10pm from September to November. A family in Jhelum running a water motor or a Chakwal shop cooling its premises can soften the bill by shifting flexible loads away from those hours where the routine allows.",
          "Planning around the seasons helps as much as any single tip. A Rawalpindi household that notes its highest winter and summer bills can set money aside in milder months, so expensive weeks never arrive as a shock. Comparing the same month across two years also reveals whether extra occupants or a deteriorating appliance are quietly pushing consumption upward."
        ],
        "list": [
          "Higher slabs mean pricier units",
          "Fuel adjustment follows generation costs",
          "Arrears carry old balances forward",
          "Peak windows change every season"
        ]
      },
      {
        "h": "Ways to pay, and why timing matters",
        "paras": [
          "Payment choices are familiar ones: a bank counter with the printed duplicate, JazzCash or Easypaisa from a phone, or the bill-payment section of a mobile banking app. Whichever route you prefer, the fourteen-digit reference is the key that routes money to the right connection, so read the name the app returns before authorising. Keeping the digital receipt until the next bill confirms the credit protects you if a payment ever goes astray.",
          "Delay carries a fixed penalty rather than a vague threat. Paying after the due date attracts a surcharge of ten percent on the amount due, turning a manageable winter heating bill in Attock into a noticeably heavier one. Setting a recurring reminder a few days ahead of the usual date, and paying from home instead of queuing, is the simplest defence for households whose paper bill sometimes arrives late or not at all."
        ],
        "list": [
          "Banks accept the printed duplicate",
          "Wallets: JazzCash and Easypaisa",
          "Banking apps use the reference number",
          "Ten percent surcharge after due date"
        ]
      },
      {
        "h": "PDF copies, SMS checks and getting help",
        "paras": [
          "The duplicate you fetch online can be saved as a PDF for your records or printed for a bank counter, and a folder of monthly PDFs makes it easy to show a landlord in Islamabad exactly which months were settled. When internet access is unavailable, texting the reference number to 8118 provides the official SMS route to bill information from an ordinary mobile phone, without needing a smartphone or data package.",
          "Problems deserve official channels rather than guesswork. The helpline 118 operates toll-free at all hours for faults and billing concerns, IESCO's own direct number is 051-9252933, and complaints can be filed in writing at ccms.pitc.com.pk to create a traceable record. Note the complaint reference you receive, keep the disputed bill beside it, and quote both when following up, whether the issue is a suspected faulty meter in Rawalpindi or an amount that does not match your readings.",
          "One digital folder for the connection pays off during disputes, house moves and tenancy settlements alike. Store each monthly PDF beside its payment receipt under a clear file name, and a question raised months later in Attock can be answered from records instead of memory. The routine also makes an unusual jump in units obvious immediately."
        ],
        "list": [
          "Save monthly bills as PDF files",
          "Text the reference to 8118",
          "118 answers toll-free, around the clock",
          "IESCO direct line: 051-9252933"
        ]
      }
    ],
    "urdu": [
      "پرانے بل کے اوپری بائیں حصے میں درج چودہ ہندسوں کا ریفرنس نمبر دیکھیں اور آخر والا حرف چھوڑ دیں۔",
      "bill.pitc.com.pk کھول کر کمپنی کے خانے میں آئیسکو کا انتخاب کریں۔",
      "ریفرنس نمبر ایک ساتھ لکھیں، ساتھ دکھائی دینے والا حفاظتی کوڈ بھریں اور تلاش کا بٹن دبائیں۔",
      "اپنا نام اور پتہ تصدیق کرنے کے بعد بل ڈاؤن لوڈ کریں اور بینک یا موبائل والٹ سے وقت پر جمع کرا دیں۔"
    ],
    "faqs": [
      {
        "q": "How can I view my IESCO bill without the paper copy?",
        "a": "Go to bill.pitc.com.pk, choose IESCO, and enter the fourteen-digit reference number printed at the top-left of any earlier bill, without the trailing R or U. Add the security code shown on the form and submit. The current duplicate appears on screen for download, printing or immediate online payment."
      },
      {
        "q": "I lost my bill and do not know the reference number. Now what?",
        "a": "Search old paid copies, bank receipts or your JazzCash, Easypaisa or banking app history, because each past payment stores the reference number used. If nothing survives, contact IESCO on 051-9252933 or the toll-free 118 helpline with your consumer details so staff can help identify the connection."
      },
      {
        "q": "Is the consumer ID the same as the reference number?",
        "a": "No, they are separate identifiers printed near each other. The reference number has fourteen digits and is what the duplicate-bill portal requires, while the consumer ID below it has ten digits and is mainly used in company records. Entering the consumer ID in the online search will not retrieve your bill."
      },
      {
        "q": "Which payment methods work for an IESCO duplicate bill?",
        "a": "A printed duplicate can be paid at a bank counter, and the same reference number works inside JazzCash, Easypaisa and mobile banking apps under electricity bill payment. Check that the name returned by the app matches yours before confirming, and keep the receipt until the next bill shows the credit."
      },
      {
        "q": "How much extra is charged for late payment?",
        "a": "Paying after the due date adds a late payment surcharge of ten percent to the amount payable. Any balance left unpaid is then carried into the next month as arrears, so one delayed payment can inflate two bills. A reminder set a few days early prevents this avoidable extra cost."
      },
      {
        "q": "Where do I report an IESCO fault or billing error?",
        "a": "Dial 118, the toll-free helpline staffed twenty-four hours a day, call IESCO directly on 051-9252933, or file a written complaint at ccms.pitc.com.pk. Keep your reference number and the disputed bill handy, and note the complaint number you are given so follow-up calls start from the existing record."
      }
    ]
  },
  "mepco": {
    "intro": "Heat defines the electricity year across much of the Multan region, where a household in Bahawalpur may run fans and coolers from morning to midnight and a shop in Sahiwal keeps its freezer working through every outage-free hour. Multan Electric Power Company issues the monthly bill for these connections, but the printed copy does not always survive the journey home. Fortunately the duplicate lives online: anyone holding the fourteen-digit reference number from a previous bill can pull up the current one, examine each charge, save it and pay it without visiting an office or waiting for a reprint.",
    "sections": [
      {
        "h": "When the MEPCO bill goes missing",
        "paras": [
          "A missing bill feels urgent only until you realise the paper itself is not the payment instrument; the reference number is. If last month's copy is filed at home, photographed on a phone, or recorded in a wallet transaction, the current bill can be fetched in under a minute. Even a bank-stamped receipt from an earlier payment carries the number needed, which is why experienced consumers in Vehari keep one old receipt permanently in a drawer.",
          "Trouble begins only when every trace has disappeared, for instance after moving into a rented house in Multan where the landlord kept all previous copies. In that situation, ask the landlord for any old bill first, since that single page solves everything. Failing that, the company can be approached through its helplines with your consumer details, rather than guessing digits, because one wrong number simply retrieves a stranger's connection or nothing at all."
        ],
        "list": [
          "Old copies carry the needed number",
          "Wallet history records past references",
          "Bank receipts work as a backup",
          "Never guess digits at random"
        ]
      },
      {
        "h": "The fourteen digits that unlock everything",
        "paras": [
          "On every MEPCO bill, the reference number occupies the top-left corner and consists of fourteen digits. A trailing R or U sometimes appears after those digits on the printed sheet; the online form wants the digits alone, so the letter is left out. Just underneath, the ten-digit consumer ID identifies the connection in company files, but typing that shorter number into the duplicate search will not bring up a bill.",
          "Treat the reference the way you treat a bank account number: store it somewhere deliberate. A photo of the bill's top-left corner, named after the house or shop it belongs to, saves a family in DG Khan from searching the whole house each month. Because the number stays the same for the same meter, saving it once quietly removes the lost-bill problem for every future month, and sharing it with a trusted family member lets someone else pay when you are travelling."
        ],
        "list": [
          "Fourteen digits, top-left of the bill",
          "Omit any trailing R or U",
          "Ten-digit consumer ID sits below",
          "Photograph and label it once"
        ]
      },
      {
        "h": "Districts covered by MEPCO",
        "paras": [
          "MEPCO's territory centres on Multan and stretches across Bahawalpur, DG Khan, Sahiwal and Vehari. It is a region of cotton and wheat farming, busy bazaars, and towns where summer temperatures push cooling loads to extremes, so monthly consumption can swing sharply between January and July. The company's official website is mepco.com.pk, where consumers can find company information alongside the billing routes described here.",
          "Within this wide area, the same reference-number system applies everywhere, from an apartment in Multan to a village home outside Vehari. What changes from place to place is usage: a tube well connection near Sahiwal, a cold store in Bahawalpur and a small home in DG Khan each produce very different patterns. Confirming that MEPCO is printed on your bill before searching matters most for properties near the edge of the service territory."
        ],
        "list": [
          "Multan and Bahawalpur divisions",
          "DG Khan, Sahiwal and Vehari",
          "Official website: mepco.com.pk",
          "One reference system across the region"
        ]
      },
      {
        "h": "Checking the duplicate bill online",
        "paras": [
          "Begin on this page or at the official portal, bill.pitc.com.pk, select MEPCO from the company menu, and enter the fourteen digits without spaces or dashes. Next, copy the security code displayed on the page into its field; this small step blocks automated abuse of the portal and takes only a few seconds. Submit the form and wait for the bill to render, particularly if you are on a weak rural data connection outside DG Khan.",
          "Before downloading, read the name and address at the top and compare the payable amount with what you expected. Agricultural and domestic connections on the same farm can be confused easily, and paying the tube well bill while the house bill goes overdue helps nobody. If the search fails, the cause is usually a transposed digit, a stale security code, or the wrong company selected, so correct the likeliest one and retry calmly."
        ],
        "list": [
          "Open bill.pitc.com.pk, choose MEPCO",
          "Enter digits as one continuous number",
          "Copy the security code exactly",
          "Confirm the connection before downloading"
        ]
      },
      {
        "h": "Peak hours, slabs and adjustments explained",
        "paras": [
          "Evening demand drives the peak-hour system for time-of-use connections, with costlier electricity during a seasonal window: 5pm to 9pm in December, January and February; 6pm to 10pm through March, April and May; 7pm to 11pm in the June to August heat; and 6pm to 10pm again from September to November. In Bahawalpur's summer, that late window overlaps exactly with family cooling hours, so pre-cooling a room or delaying a motor can genuinely trim the expensive portion.",
          "Other lines on the bill deserve a glance too. Slab pricing means each successive band of units costs more per unit, so crossing into a higher band during a hot month in Multan raises the average price of the whole bill. A fuel price adjustment passes through changes in generation cost, while arrears simply show an earlier balance that was never cleared. Separating these three items tells you whether a high bill reflects heat, old debt or system-wide costs.",
          "Budgeting for the hottest months deserves deliberate attention in this region. A Bahawalpur family that reviews last July's bill before summer begins can estimate what cooling will cost and spread that burden across spring savings. Watching units rather than rupees alone shows whether a new cooler, longer shop hours in Sahiwal or a struggling refrigerator motor is driving the increase."
        ],
        "list": [
          "Peak window moves with the season",
          "Slabs raise the per-unit price",
          "Fuel adjustment mirrors generation costs",
          "Arrears mean an old balance remains"
        ]
      },
      {
        "h": "Paying, printing and raising a complaint",
        "paras": [
          "The fetched duplicate can be printed for a bank counter or saved as a PDF, and payment is equally possible through JazzCash, Easypaisa or a mobile banking app using the same reference number. Whichever channel you choose, verify the consumer name the system returns before authorising, and retain the receipt until the following bill shows the amount credited. Households in Sahiwal who pay from home each month rarely miss a date, which matters because late payment adds a ten percent surcharge to the amount due.",
          "For information without internet, sending the reference number by SMS to 8118 is the official text route. Faults and billing grievances can be reported on the toll-free helpline 118 at any hour, directly to MEPCO on 061-9220313, or in writing through ccms.pitc.com.pk, which creates a complaint record you can quote later. Keeping monthly PDFs alongside complaint references gives a household in Vehari a tidy paper trail whenever a reading or charge is questioned.",
          "A simple monthly archive turns arguments into arithmetic. When every PDF and payment receipt for a Vehari home sits in one phone folder, a landlord and tenant can settle a final bill in minutes, and a sudden rise in consumption stands out against earlier months. That evidence also strengthens any complaint, because dates, amounts and readings are already organised."
        ],
        "list": [
          "Print it, or save the PDF",
          "Pay via bank, JazzCash or Easypaisa",
          "SMS the reference to 8118",
          "MEPCO direct line: 061-9220313"
        ]
      }
    ],
    "urdu": [
      "کسی پرانے میپکو بل سے اوپر بائیں جانب لکھا چودہ ہندسوں والا ریفرنس نمبر حاصل کریں، آخر کا حرف شامل نہ کریں۔",
      "bill.pitc.com.pk پر جا کر کمپنیوں میں سے میپکو منتخب کریں۔",
      "ریفرنس نمبر لکھنے کے بعد اسکرین والا سیکیورٹی کوڈ درج کریں اور بل تلاش کریں۔",
      "نام اور رقم کی تصدیق کر کے بل محفوظ کریں، پھر مقررہ تاریخ سے پہلے بینک یا موبائل والٹ سے ادا کر دیں۔"
    ],
    "faqs": [
      {
        "q": "How do I get my MEPCO duplicate bill online?",
        "a": "Visit bill.pitc.com.pk, select MEPCO, and type the fourteen-digit reference number from the top-left of a previous bill, skipping any trailing R or U. Enter the security code shown beside the form and submit. Your latest bill appears on screen, ready to save as a PDF, print or pay immediately."
      },
      {
        "q": "My bill is lost and I have no old copy. What can I do?",
        "a": "Check JazzCash, Easypaisa or banking app history and any bank-stamped receipt, since past payments record the reference number. A landlord may also hold an old copy for rented premises. If nothing turns up, call 118 or MEPCO on 061-9220313 with your consumer details for help identifying the connection."
      },
      {
        "q": "Why does the portal reject my reference number?",
        "a": "The common reasons are including the trailing R or U, typing the ten-digit consumer ID instead of the fourteen-digit reference, selecting the wrong company, or copying the security code incorrectly. Recheck each digit against an old bill, refresh the code, confirm MEPCO is selected, and then submit the form again."
      },
      {
        "q": "Can I pay the duplicate through JazzCash or Easypaisa?",
        "a": "Yes, both wallets accept MEPCO bill payments using the fourteen-digit reference number, as do mobile banking apps and bank counters with a printed copy. Confirm the name and amount shown before authorising payment, and keep the transaction receipt until the next bill confirms that the amount was credited correctly."
      },
      {
        "q": "What is the penalty for paying a MEPCO bill late?",
        "a": "A surcharge of ten percent is added when payment is made after the due date, and any amount still unpaid is carried forward as arrears on the next bill. Paying a few days early through a wallet or banking app avoids the surcharge and the queues that form near the deadline."
      },
      {
        "q": "How do I complain about a MEPCO billing problem?",
        "a": "Call the toll-free 118 helpline, which operates twenty-four hours a day, ring MEPCO directly on 061-9220313, or lodge a written complaint at ccms.pitc.com.pk. Have your reference number and the disputed bill ready, and save the complaint reference so you can quote it during any follow-up conversation."
      }
    ]
  },
  "fesco": {
    "intro": "A Faisalabad household that cannot find this month's electricity bill does not need to wait for a second paper copy to arrive. With the 14-digit reference number from any earlier FESCO bill, you can open the current duplicate online, confirm the amount and due date, and pay through a bank or mobile wallet. This guide covers the reference, security code, lost bills, payment, charges and complaints.",
    "sections": [
      {
        "h": "Which areas FESCO serves",
        "paras": [
          "FESCO is the Faisalabad Electric Supply Company. Its name is most closely linked with Faisalabad itself, but the same duplicate-bill route also covers consumers in Jhang, Sargodha, Mianwali and Toba Tek Singh. A shopkeeper in Jhang and a family in Mianwali therefore follow the same online process, even though their local offices and complaint handling are separate.",
          "Before entering anything, glance at the company name printed on an old bill or shown beside the meter connection. Choosing the wrong distribution company is a common reason a correct-looking reference number returns no result. If your bill says FESCO, stay on this page; if another company is named, use that company's page instead of repeatedly retrying here."
        ],
        "list": [
          "Faisalabad",
          "Jhang and Sargodha",
          "Mianwali",
          "Toba Tek Singh"
        ]
      },
      {
        "h": "Finding the 14-digit reference",
        "paras": [
          "Look at the top-left area of a previous FESCO bill. The reference number there contains 14 digits and is the key used for the online duplicate. Copy the digits in order, without spaces or dashes. Some printed bills place a letter such as R or U near the number; leave that letter out and type only the 14 digits.",
          "Do not confuse this with the 10-digit consumer ID, which identifies the connection for other purposes but is not a substitute in the duplicate-bill field. If the print has faded, compare two older bills side by side, enlarge a phone photograph, or ask another family member who may have saved the number in a banking app. One transposed digit can point to no record at all, so read the sequence back slowly before submitting."
        ],
        "list": [
          "Top-left of bill",
          "Fourteen digits only",
          "Omit R or U",
          "Consumer ID differs"
        ]
      },
      {
        "h": "Opening the duplicate bill",
        "paras": [
          "Enter the 14-digit reference in the checker on this page, then type the security code exactly as it appears in the image. That code is a simple safeguard against automated misuse; it is not a password and it changes when the page is refreshed. If the characters are hard to read, request a fresh code rather than guessing, because a wrong code stops the search even when the reference is correct.",
          "The result is drawn through the official PITC bill system at bill.pitc.com.pk, the same source used for duplicate electricity bills. Once the bill opens, check three things before paying: the consumer name, the billing month and the due date. A tenant in Faisalabad who has just moved in should be especially careful to confirm the name and address belong to the rented premises, not to a previous house saved in the phone."
        ],
        "list": [
          "Reference without spaces",
          "Security code exactly",
          "Refresh unreadable codes",
          "Verify name and date"
        ]
      },
      {
        "h": "When every bill is lost",
        "paras": [
          "Losing one month's bill is easy to solve when an older copy survives. The harder case is a new connection, a house move, or a clear-out in which every previous bill was thrown away. In that situation, first search phone photographs, bank or wallet payment history, and messages from family members; a past successful payment often preserves the reference number.",
          "If nothing turns up, contact FESCO on 041-9220229 or call the nationwide electricity helpline on 118 and explain that you need help identifying the connection. Keep any available consumer details ready so staff can guide you. Do not pay a stranger who offers to fetch a bill in exchange for personal documents, and never share banking passwords or one-time codes with anyone claiming to retrieve it for you."
        ],
        "list": [
          "Payment history first",
          "Photos and family chats",
          "FESCO: 041-9220229",
          "Helpline: 118"
        ]
      },
      {
        "h": "Paying by bank or wallet",
        "paras": [
          "After confirming the duplicate, you can pay at a bank counter or through internet and mobile banking, JazzCash, Easypaisa, or another bill-payment app that lists FESCO. Select electricity bills, choose FESCO, enter the same 14-digit reference, and wait for the app to display the consumer name and payable amount. That confirmation screen is your final safeguard; if the name is unfamiliar, stop and recheck the digits instead of confirming.",
          "Pay the full amount shown for the current bill and keep the transaction receipt or screenshot until the next bill arrives. If a payment appears deducted but the status stays unclear, note the transaction reference and time, then contact the bank or wallet provider first, since they control the payment record. Paying early leaves room to resolve delays without a late charge."
        ],
        "list": [
          "Select FESCO",
          "Match displayed name",
          "Pay current total",
          "Keep the receipt"
        ]
      },
      {
        "h": "Late charge, PDF and printing",
        "paras": [
          "Every bill carries a due date, and payment after that date attracts a late payment surcharge of 10%. The bill also shows the higher amount payable after the due date, so if you have already missed it, pay that updated figure rather than the original total. Paying only the earlier amount can leave a balance that rolls into the next month as arrears.",
          "A duplicate opened online can be saved as a PDF or printed for your records, which is useful for tenants who reimburse a landlord or families who split household expenses. Store the file with a clear name showing the month, and keep it somewhere private because it contains your name, address and reference number."
        ],
        "list": [
          "Respect the due date",
          "Late amount is higher",
          "PDF named by month",
          "Keep copies private"
        ]
      },
      {
        "h": "Arrears, fuel adjustment and slabs",
        "paras": [
          "If the total looks higher than expected, read the bill line by line instead of judging by units alone. Arrears mean an unpaid balance carried from an earlier period, which can arise after a missed month or a short payment. The fuel price adjustment, often shortened to FPA, reflects changes in fuel costs and can add to or reduce a bill depending on the period it covers.",
          "Electricity charges also depend on how many units were consumed, with consumption falling into slabs, alongside taxes and other printed charges. Compare the meter reading dates and units with the previous month before assuming an error. A longer billing period, heavier summer cooling, or guests staying in the house can all lift units. If the reading itself looks wrong, note the current meter reading and raise it through the complaint channels below."
        ],
        "list": [
          "Arrears carried forward",
          "FPA moves both ways",
          "Slabs follow units",
          "Compare reading dates"
        ]
      },
      {
        "h": "Peak hours, complaints and saving reference",
        "paras": [
          "Timing heavy appliance use away from peak hours can help households manage consumption. Peak periods run from 5pm to 9pm in December to February, 6pm to 10pm from March to May, 7pm to 11pm from June to August, and 6pm to 10pm from September to November. Running a washing machine or water motor outside those windows is a practical habit where your routine allows it.",
          "Finally, save the 14-digit reference in your phone contacts under a clear label such as FESCO home, and share it with one trusted family member. For faults or billing complaints, call 118, the toll-free helpline available 24 hours a day, contact FESCO directly on 041-9220229, visit fesco.com.pk, use the SMS service on 8118, or lodge an online complaint through ccms.pitc.com.pk. Keep the complaint reference you receive so follow-up calls start from the same record."
        ],
        "list": [
          "118 toll-free, 24/7",
          "041-9220229 direct",
          "SMS 8118",
          "ccms.pitc.com.pk"
        ]
      },
      {
        "h": "Planning FESCO Use Around Home and Workshop Routines",
        "paras": [
          "In Faisalabad, Jhang and Sargodha, many homes sit beside a small workshop, tailoring unit, dairy chiller or repair bench. That mix makes planning more useful than waiting for the FESCO bill to arrive. Note which loads run daily, which appear only on busy order days, and which can wait. A household needs fans, lights, a refrigerator and water pumping at predictable hours, while a workshop adds motors, compressors, welding sets or sewing machines in short bursts. When both peak together, units climb quickly even if each task feels brief. Separating heavy work from the evening household rush, where practical, gives a clearer picture of consumption and eases pressure on the same hours.",
          "Reading units turns guesswork into control. Check the meter at roughly the same time each week, write down the reading, and subtract the previous figure to see the units used in that interval. Compare a normal week with one containing extra workshop orders, guests, pumping or longer fan and air-conditioner use. The comparison shows whether a higher bill came from routine demand or a few exceptional days. Also note the billing period printed on the bill, because a longer cycle can raise the total without any change in daily habits. Keep the diary with your reference details so the next bill can be checked against your own record before payment.",
          "Peak-hour timing matters through the year. The peak windows are 5-9 in December to February, 6-10 in March to May, 7-11 in June to August, and 6-10 in September to November. Moving flexible jobs such as laundry, water storage, battery charging or non-urgent machine work outside those windows can help manage time-sensitive usage, especially where time-of-use metering applies. Treat slab and fuel price adjustment, or FPA, with caution: crossing into a higher consumption slab can change the cost pattern, and FPA can vary month to month, so last month's bill is not a fixed promise for the next. Plan from recorded units, not memory, and review the printed charges line by line each cycle."
        ]
      },
      {
        "h": "Keeping a Meter-Reading Diary for a Faisalabad Home",
        "paras": [
          "A simple diary can tell a Faisalabad household more about its electricity use than any guess made when the bill arrives. Choose one fixed moment each week, such as Sunday morning, and write down the date and the meter reading exactly as shown. A notebook kept near the meter works, and so does a note on a phone, provided the entries stay in one place. Beside each reading, add a few words about the week: guests staying over, a water motor repaired, extra ironing, or a fan or cooler running through the night. Those small notes explain the numbers later.",
          "The value appears when you subtract last week's reading from this week's and see the units your home actually used. After a few entries, a normal week becomes recognisable, and an unusual jump stands out immediately instead of surprising you at month end. You can also project the month by extending the weekly figure, then compare that estimate with the units printed on the FESCO bill when it arrives. If the billed units and your diary disagree noticeably, check the reading dates first, re-read the meter carefully, and keep your dated entries ready if you need to raise the difference through official channels.",
          "Use the diary to test small changes rather than relying on memory. Mark the evenings when heavy appliances run during peak hours, remembering the seasonal peak windows of 5-9 in December to February and 7-11 in June to August, then try shifting laundry, water pumping or charging to earlier or later times for a fortnight. Compare the following weekly readings with the weeks before. If units fall, keep the new routine; if they do not, the diary shows that too, and you can look elsewhere. Month by month, this modest record turns the bill from a mystery into a pattern your family can manage."
        ]
      }
    ],
    "urdu": [
      "پرانے فیسکو بل کے اوپر بائیں جانب درج چودہ ہندسوں والا ریفرنس نمبر نوٹ کریں، اس کے ساتھ لکھا حرف شامل نہ کریں۔",
      "اس صفحے پر وہی نمبر بغیر خالی جگہ کے لکھیں اور تصویر میں دیا گیا حفاظتی کوڈ احتیاط سے درج کریں۔",
      "بل کھلنے پر نام، مہینہ اور آخری تاریخ ضرور جانچیں، پھر بینک، جاز کیش یا ایزی پیسہ سے ادائیگی کریں۔",
      "ادائیگی کی رسید محفوظ رکھیں اور ریفرنس نمبر موبائل میں لکھ لیں تاکہ اگلے مہینے دوبارہ تلاش نہ کرنا پڑے۔"
    ],
    "faqs": [
      {
        "q": "How can I check my FESCO duplicate bill online?",
        "a": "Enter the 14-digit reference number from the top-left of an earlier FESCO bill into the checker on this page, then type the security code shown in the image. The current bill opens through the official PITC system. Confirm the name, billing month and due date before paying through any channel."
      },
      {
        "q": "Where exactly is the reference number printed?",
        "a": "It sits at the top-left of the bill and contains 14 digits. Type only those digits, without spaces, and leave out any R or U letter printed beside them. The separate 10-digit consumer ID identifies the connection but does not replace the reference number for fetching a duplicate bill online."
      },
      {
        "q": "What should I do if I have lost every old bill?",
        "a": "First search bank or wallet payment history, phone photographs and family messages, because a previous payment usually preserves the reference number. If nothing is found, call FESCO on 041-9220229 or the toll-free 118 helpline and ask how to identify your connection. Never share banking passwords with anyone offering help."
      },
      {
        "q": "Can I pay my FESCO bill through JazzCash or Easypaisa?",
        "a": "Yes. Open the bill-payment section, select electricity and then FESCO, enter the 14-digit reference, and check that the displayed consumer name and amount match your duplicate bill before confirming. Keep the transaction receipt or screenshot until the next bill confirms the payment has been adjusted correctly."
      },
      {
        "q": "What happens if I pay after the due date?",
        "a": "A late payment surcharge of 10% applies once the due date passes. Your bill prints the higher amount payable after that date, so pay that updated figure in full. Paying only the original total can leave a shortfall that appears as arrears on the following month's bill."
      },
      {
        "q": "How do I complain about a wrong FESCO bill or fault?",
        "a": "Call 118, the toll-free electricity helpline available 24 hours a day, or contact FESCO directly on 041-9220229. You can also use the SMS service on 8118 or submit an online complaint at ccms.pitc.com.pk. Note the complaint reference you receive and keep your current meter reading ready for billing queries."
      }
    ]
  },
  "gepco": {
    "intro": "The bill was due this week, the envelope never arrived, and now a household in Sialkot is wondering whether payment must wait. It does not. GEPCO consumers can pull up the current duplicate bill online with the reference number from an earlier month, check the payable amount in minutes, and settle it through a bank counter, JazzCash, Easypaisa or a banking app. Below is a practical walkthrough of the reference number, the security code, payment choices, late charges and complaint routes. Keep an old bill beside you; nearly every step returns to those fourteen digits.",
    "sections": [
      {
        "h": "Start with an old bill, not the missing one",
        "paras": [
          "Everything begins with any previous GEPCO bill you still have, even one from several months ago. At its top-left corner you will find a 14-digit reference number, the identifier the online system uses to fetch the latest bill for that connection. Copy those digits exactly, ignoring any R or U letter printed alongside, and do not insert spaces between groups of numbers.",
          "Nearby on the bill is a 10-digit consumer ID. It is useful when speaking to staff about the connection, but it will not open the duplicate in place of the reference. If the print is smudged, compare it with a payment receipt from your bank or wallet app, where the reference used for a successful earlier payment is usually recorded in the transaction history."
        ],
        "list": [
          "Top-left reference",
          "Count fourteen digits",
          "No R, U or spaces",
          "Separate consumer ID"
        ]
      },
      {
        "h": "Fetching the duplicate and passing the security code",
        "paras": [
          "Type the reference into the checker above and then enter the security code displayed beside it. The code proves a person is making the request and changes each time the page loads. When the characters are unclear, refresh for a new code instead of guessing repeatedly; the search will not proceed until the code matches, however accurate the reference number may be.",
          "Your bill is retrieved through bill.pitc.com.pk, the official PITC duplicate-bill system. When it appears, pause before paying and read the consumer name, the month and the amount payable within the due date. Families in Gujranwala who manage bills for parents at another address should double-check they have opened the intended house's bill, since saved reference numbers for two homes are easy to mix up."
        ],
        "list": [
          "Reference, then code",
          "Refresh unclear codes",
          "Right house, right name",
          "Note due-date amount"
        ]
      },
      {
        "h": "GEPCO coverage: from Gujranwala to Mandi Bahauddin",
        "paras": [
          "GEPCO stands for Gujranwala Electric Power Company. Alongside Gujranwala, its consumers include households and businesses in Sialkot, Gujrat, Narowal and Mandi Bahauddin. The duplicate-bill method is identical across all of these places; only the local office dealing with a physical fault or a meter dispute changes with your location.",
          "If the checker returns nothing, resist the urge to keep pressing submit. First confirm the old bill really says GEPCO, then recount the digits and check for a swapped pair of numbers. A reference belonging to a different distribution company will not produce a GEPCO bill, and repeated attempts cannot fix a number copied from the wrong document. That check saves time where relatives' bills are stored together."
        ],
        "list": [
          "Gujranwala",
          "Sialkot and Gujrat",
          "Narowal",
          "Mandi Bahauddin"
        ]
      },
      {
        "h": "No old bill at all? Recover the reference first",
        "paras": [
          "A lost bill becomes a bigger problem when no earlier copy exists, for example after moving into a rented house in Gujrat or clearing out old paperwork. Begin with digital traces: wallet and banking histories, photographs of documents, and messages where a relative may have sent the bill for payment. One successful past transaction is often enough to recover the number.",
          "When those searches fail, call GEPCO on 055-9200516 or dial 118, the toll-free helpline that operates around the clock, and ask how the connection can be identified. Have whatever details you do know ready before calling. Avoid anyone who demands money or banking credentials to find your bill; legitimate help never requires your password or a one-time code."
        ],
        "list": [
          "Wallet history search",
          "Photos and chats",
          "GEPCO: 055-9200516",
          "118 helpline"
        ]
      },
      {
        "h": "Ways to pay once the bill is on screen",
        "paras": [
          "Payment can be made at a bank branch, through mobile or internet banking, or inside JazzCash and Easypaisa under their electricity bill-payment options. Whichever route you choose, select GEPCO, enter the 14-digit reference, and wait for the consumer name and amount to appear. Treat that confirmation screen as a checkpoint: the name must match the duplicate you just opened before you authorise anything.",
          "After paying, save the digital receipt or keep the stamped counterfoil until the next bill arrives and shows the payment adjusted. If money leaves your account but the status remains pending, contact the bank or wallet provider with the transaction reference, because they hold the payment record. Paying a day or two early gives you time to sort out such delays calmly. A screenshot with the date visible is easier to find later."
        ],
        "list": [
          "Bank or mobile wallet",
          "Choose GEPCO",
          "Name must match",
          "Keep receipt"
        ]
      },
      {
        "h": "The cost of paying late, and keeping a PDF copy",
        "paras": [
          "Missing the due date adds a late payment surcharge of 10% to the bill. The printed bill shows both the amount payable within the due date and the higher amount payable afterwards, so anyone paying late should use the higher figure. Settling only the original total leaves the difference outstanding, and that remainder can return next month labelled as arrears.",
          "While the duplicate is open, save it as a PDF or print a copy for your files. This helps when a landlord asks a tenant for proof, when siblings share a parent's expenses, or when you later question a charge. Name the file by month, store it privately, and remember it contains personal details and your reference number, so avoid forwarding it to unknown people."
        ],
        "list": [
          "10% late surcharge",
          "Higher late figure",
          "PDF by month",
          "Private storage"
        ]
      },
      {
        "h": "Why the total changed: arrears, FPA and slabs",
        "paras": [
          "A higher total does not automatically mean a mistake. Arrears are balances carried forward from earlier unpaid or partly paid bills. Fuel price adjustment, shortened to FPA, passes through changes in the cost of generating electricity and may increase or decrease a particular month's bill. Taxes and other charges appear as their own lines and should be read individually.",
          "The energy charge itself depends on units consumed and the slab those units fall into, so a month with more air-conditioning or a longer gap between meter readings can cost noticeably more. Compare units and reading dates with the previous bill before complaining. If the meter reading printed does not resemble the reading on your meter, photograph the meter and report the discrepancy promptly."
        ],
        "list": [
          "Arrears from shortfalls",
          "FPA varies",
          "Slabs and units",
          "Reading-date comparison"
        ]
      },
      {
        "h": "Peak-hour habits, complaints and protecting the number",
        "paras": [
          "Shifting flexible loads away from peak hours is one of the few bill habits fully in your control. Peak time is 5pm to 9pm during December to February, 6pm to 10pm in March to May, 7pm to 11pm through June to August, and 6pm to 10pm from September to November. Laundry and water pumping scheduled outside those hours ease demand when the system is busiest.",
          "For a fault, a billing dispute or a meter concern, call 118 free of charge at any hour, ring GEPCO directly on 055-9200516, check gepco.com.pk, use the SMS service on 8118, or file online at ccms.pitc.com.pk, keeping the complaint reference for follow-up. And once this month is settled, store the 14-digit reference in your phone under a clear GEPCO label so next month's duplicate takes seconds, not a search through drawers."
        ],
        "list": [
          "118 toll-free",
          "055-9200516 direct",
          "SMS 8118",
          "ccms.pitc.com.pk"
        ]
      }
    ],
    "urdu": [
      "گیپکو کے کسی پرانے بل سے چودہ ہندسوں کا ریفرنس نمبر دیکھیں جو بل کے اوپر بائیں طرف درج ہوتا ہے۔",
      "وہ نمبر اس صفحے میں لکھ کر ساتھ دکھایا گیا حفاظتی کوڈ بھی درست درج کریں۔",
      "نیا بل سامنے آئے تو صارف کا نام اور ادائیگی کی آخری تاریخ پڑھ کر بینک یا موبائل والیٹ سے رقم جمع کرائیں۔",
      "رسید سنبھال کر رکھیں اور ریفرنس نمبر فون میں محفوظ کر لیں تاکہ آئندہ بل فوراً مل سکے۔"
    ],
    "faqs": [
      {
        "q": "How do I get a duplicate GEPCO bill online?",
        "a": "Take the 14-digit reference number from the top-left of any earlier GEPCO bill, enter it in the checker on this page, and type the security code shown. The latest bill loads through the official PITC system at bill.pitc.com.pk. Verify the name, month and due date before making payment."
      },
      {
        "q": "Is the consumer ID the same as the reference number?",
        "a": "No, they are different identifiers. The reference number has 14 digits, appears at the top-left of the bill, and is what the duplicate-bill checker requires, without any R or U letter. The consumer ID has 10 digits and is mainly useful when discussing the connection with GEPCO staff."
      },
      {
        "q": "Which cities does GEPCO supply?",
        "a": "GEPCO, the Gujranwala Electric Power Company, serves Gujranwala along with Sialkot, Gujrat, Narowal and Mandi Bahauddin. Consumers in all of these areas use the same online duplicate-bill process with their 14-digit reference number. Always confirm the company name on your old bill before entering the number here."
      },
      {
        "q": "What if the bill never arrived and I have no old copy?",
        "a": "Search your bank, JazzCash or Easypaisa history, document photographs and family messages for a previous payment showing the reference number. If that fails, call GEPCO on 055-9200516 or the toll-free 118 helpline for guidance on identifying the connection. Never hand banking passwords to anyone offering to help."
      },
      {
        "q": "How much extra is charged for late payment?",
        "a": "Paying after the due date adds a late payment surcharge of 10%. The bill prints the higher amount payable after the due date, and that full figure should be paid. Paying only the original amount leaves a balance that can appear as arrears on the next month's bill."
      },
      {
        "q": "Where can I complain about a GEPCO fault or billing error?",
        "a": "Dial 118, the toll-free helpline available 24 hours a day, or call GEPCO directly on 055-9200516. The SMS service on 8118 and the online complaint portal at ccms.pitc.com.pk are also available. Keep the complaint reference number you receive, and have your meter reading ready for billing disputes."
      }
    ]
  },
  "pesco": {
    "intro": "For consumers in Peshawar, Mardan, Swat and Kohat, a missing electricity bill no longer means a trip to the office just to learn the amount. The current PESCO duplicate can be opened online with the reference number printed on an earlier bill, checked against the due date, and paid from a phone or bank counter. One important change comes first, though: since 1 July 2025 the Hazara region, including Abbottabad, has moved from PESCO to HAZECO, so readers there should use their new company's bill route instead.",
    "sections": [
      {
        "h": "Is your connection still PESCO?",
        "paras": [
          "PESCO is the Peshawar Electric Supply Company, serving Peshawar, Mardan, Swat and Kohat among its areas. The Hazara division, including Abbottabad, was separated into HAZECO with effect from 1 July 2025. That means an old bill from Abbottabad may carry PESCO branding while the current connection belongs to the new company, and the reference may not behave as expected on a PESCO page.",
          "The safest habit is to read the company name on your most recent bill before typing anything. If it says PESCO, the steps below apply in full. If it names HAZECO or any other company, follow that company's duplicate-bill route rather than forcing the number into this checker and assuming the system is broken."
        ],
        "list": [
          "Peshawar and Mardan",
          "Swat",
          "Kohat",
          "Hazara now HAZECO"
        ]
      },
      {
        "h": "Fourteen digits at top-left",
        "paras": [
          "On a previous PESCO bill, the reference number is printed at the top-left and runs to 14 digits. Enter those digits in sequence, with no spaces, and omit any R or U letter shown next to them. Because the number is long, reading it aloud in small groups while typing reduces the chance of swapping two digits, the single most common cause of a failed search.",
          "Do not substitute the 10-digit consumer ID. That shorter number identifies the connection in office records, but the duplicate-bill system asks specifically for the 14-digit reference. If an old bill is torn or faded, a saved wallet transaction from a month when you paid successfully usually shows the reference that was used."
        ],
        "list": [
          "Top-left, fourteen digits",
          "No spaces",
          "Omit R or U",
          "Consumer ID: ten digits"
        ]
      },
      {
        "h": "Checking bill and security code",
        "paras": [
          "Place the reference in the checker on this page and copy the security code from the image into its box. The code changes on every load and exists to block automated abuse; it is not linked to your account and nobody from the company will ever ask you to reveal it over the phone. If it is blurred, refresh the page for a clearer one instead of guessing.",
          "The duplicate is served through bill.pitc.com.pk, the official PITC system for electricity bills. Once it opens, confirm the consumer name, billing month, units and due date. A family in Mardan paying for a relative's house in Peshawar should take extra care here, because two saved references can easily be confused and a payment made against the wrong house is troublesome to unwind."
        ],
        "list": [
          "Reference plus code",
          "Refresh blurred codes",
          "Never share codes",
          "Check month and units"
        ]
      },
      {
        "h": "If every copy of the bill has been lost",
        "paras": [
          "When no earlier bill survives, the reference number has to be recovered before the online checker can help. Look through bank and mobile-wallet histories for a past electricity payment, check photographs of documents on your phone, and ask relatives who may have paid on your behalf. In many homes, one of those traces quietly preserves the number.",
          "Failing that, telephone PESCO on 091-9212010 or call 118, the toll-free helpline staffed 24 hours a day, and explain that the bill and reference are both missing. Keep whatever connection details you know within reach. Treat unsolicited offers to retrieve your bill for a fee with suspicion, and never disclose banking passwords or one-time codes to anyone. Writing the recovered number in two places, once in the phone and once with household papers, prevents the same search from repeating during the next billing cycle."
        ],
        "list": [
          "Past payment traces",
          "Family messages",
          "PESCO: 091-9212010",
          "118 toll-free"
        ]
      },
      {
        "h": "Paying by bank, JazzCash, Easypaisa or banking app",
        "paras": [
          "With the duplicate confirmed, payment options include a bank branch, internet or mobile banking, JazzCash and Easypaisa. Inside whichever service you use, choose electricity bills, select PESCO, and enter the 14-digit reference. The service should then display the consumer name and amount; only confirm when both match the bill you opened, because that screen is the last chance to catch a mistyped digit.",
          "Keep the receipt, whether a stamped counterfoil or a digital confirmation, until the following bill shows the payment adjusted. If the amount is deducted but the transaction hangs in a pending state, raise it with the bank or wallet provider using the transaction reference, since the payment record sits with them. Paying before the final day leaves breathing room for exactly this kind of delay."
        ],
        "list": [
          "Bank, JazzCash, Easypaisa",
          "Select PESCO",
          "Match before confirming",
          "Keep receipt"
        ]
      },
      {
        "h": "Late payment, the 10% surcharge and printed copies",
        "paras": [
          "Each bill states a due date and two payable figures: the amount within that date and a higher amount afterwards. Paying late attracts a surcharge of 10%, so if the date has already passed, settle the higher printed figure in full. Paying the lower amount late does not close the bill; the shortfall survives and can reappear as arrears next month.",
          "The online duplicate can be downloaded as a PDF or printed whenever a record is needed, for example when a tenant in Kohat reimburses a landlord or a family reviews a year of expenses. Give the file a name that includes the month and store it privately, since a bill carries your name, address and reference number in one place."
        ],
        "list": [
          "Within versus after date",
          "10% late surcharge",
          "Pay higher figure",
          "Private PDF copy"
        ]
      },
      {
        "h": "Arrears, fuel adjustment, slabs",
        "paras": [
          "Before disputing a total, separate its parts. Arrears are unpaid amounts carried from earlier months, often after a missed or partial payment. The fuel price adjustment, or FPA, reflects fuel-cost changes for an earlier period and can push a bill up or pull it down. Taxes and other charges are itemised separately and deserve a line-by-line read.",
          "Units consumed drive the energy charge through slab pricing, so heavier use, a longer interval between readings, or seasonal heating and cooling can all raise the amount even when nothing is wrong. Compare this month's units and reading dates with the last bill. If the printed reading bears no relation to your meter, note the actual reading, photograph the meter, and report it through the channels below."
        ],
        "list": [
          "Arrears explained",
          "FPA both directions",
          "Slab pricing",
          "Meter-reading check"
        ]
      },
      {
        "h": "Peak hours, complaints, SMS and saving the number",
        "paras": [
          "Households can soften demand by moving flexible tasks outside peak hours: 5pm to 9pm in December to February, 6pm to 10pm from March to May, 7pm to 11pm in June to August, and 6pm to 10pm across September to November. In Swat, where winter evenings arrive early, that December-to-February window is worth planning around for heaters and water motors alike. Small shifts repeated daily matter more than a single dramatic change that the household cannot maintain through the whole month.",
          "For faults or billing complaints, dial 118 free at any hour, call PESCO directly on 091-9212010, visit pesco.com.pk, use the SMS service on 8118, or submit a complaint online at ccms.pitc.com.pk, noting the reference you are given. Finally, store the 14-digit reference in your phone contacts and share it with a trusted family member, so a lost envelope next month becomes a two-minute task instead of a problem."
        ],
        "list": [
          "118, any hour",
          "091-9212010 direct",
          "SMS 8118",
          "ccms.pitc.com.pk"
        ]
      },
      {
        "h": "Seasonal Planning for PESCO Homes from Peshawar to Swat",
        "paras": [
          "Electricity planning in the PESCO region changes sharply with place and season. A home in Peshawar or Mardan may lean heavily on fans and cooling through long, hot months, while a family in Swat faces a different balance, with cooler nights but greater reliance on heating, lighting and water heating when temperatures fall. Kohat households may move between both patterns as the year turns. Instead of copying another city's routine, map your own: list the appliances that dominate in summer, those that return in winter, and the few that run all year. That seasonal map explains why two bills from the same house can look unrelated, and helps you prepare before the expensive months arrive.",
          "A meter reading diary is the most reliable companion to that map. Once a week, record the date, the meter reading, and a short note about the week: guests staying over, a cold spell, a heatwave, extra pumping, or a room closed off and unused. The difference between readings gives the units consumed, and the notes explain the story behind the number. Over two or three cycles, patterns emerge. You may find winter heating in one room costs more than expected, or summer cooling is concentrated in a few evening hours. With that evidence, small changes become targeted: servicing a fan, sealing a draughty door, shifting a load, or fixing a leaking tap that keeps a pump cycling.",
          "Timing and payment discipline complete the plan. The peak windows are 5-9 in December to February, 6-10 in March to May, 7-11 in June to August, and 6-10 in September to November, so flexible tasks are best scheduled away from those hours where your routine allows. To avoid arrears, check each bill as soon as it arrives, compare its units and reading dates with your diary, and set aside the amount early instead of waiting for the due date. If a bill looks inconsistent with your records, query it promptly through the official channel shown on the bill rather than letting it sit unpaid while another cycle accumulates. Steady records, seasonal awareness and early payment keep surprises small."
        ]
      },
      {
        "h": "A Simple Bill Calendar for Homes in Swat, Kohat and Mardan",
        "paras": [
          "A bill calendar suits PESCO households because the rhythm of the month is predictable even when daily life is not. Whether home is in Swat, Kohat or Mardan, mark three points on a wall calendar or phone reminder: the week the new bill is usually expected, the day you will check it, and the due date printed on it once it arrives. Set the checking reminder a few days before the due date rather than on the date itself, so there is time to arrange money or sort out a question without rushing.",
          "Turn each month into the same short routine. Open the bill with your reference number, confirm the name and address are yours, then read the amount payable, the units consumed, any carried-forward balance, and the due date before paying anything. Paying a little early is calmer than paying at the last moment, especially in weeks when work, weather or family commitments crowd the calendar. Once payment is done, save the receipt, write the paid date beside the due date, and note the method used. That single line, repeated monthly, becomes a complete payment history you can consult whenever a later bill looks unclear.",
          "Review the calendar as seasons change, because usage in a cold Swat winter and a hot Kohat or Mardan summer will not look alike, and heavier months deserve earlier saving rather than last-minute borrowing. Note the seasonal peak windows too, 5-9 during December-February and 7-11 during June-August, and plan heavy appliance use outside those hours where the household reasonably can. Finally, let one other trusted family member know where the reference number and receipts are kept. If illness or travel interrupts your routine, that person can follow the same calendar, check the bill, and keep the home's payments on schedule."
        ]
      }
    ],
    "urdu": [
      "سب سے پہلے پرانے بل پر کمپنی کا نام دیکھیں، کیونکہ ہزارہ اور ایبٹ آباد اب پیسکو کے بجائے ہزیکو میں شامل ہیں۔",
      "پیسکو بل کے اوپر بائیں جانب موجود چودہ ہندسوں کا ریفرنس نمبر لکھیں اور حفاظتی کوڈ بھی درج کریں۔",
      "بل کھل جائے تو نام، رقم اور آخری تاریخ تصدیق کر کے بینک، جاز کیش یا ایزی پیسہ سے ادا کریں۔",
      "رسید اپنے پاس رکھیں اور ریفرنس نمبر موبائل میں محفوظ کر لیں تاکہ اگلا بل آسانی سے مل جائے۔"
    ],
    "faqs": [
      {
        "q": "How can I check my PESCO duplicate bill online?",
        "a": "Enter the 14-digit reference number from the top-left of an earlier PESCO bill into the checker on this page, then type the security code shown in the image. Through the official PITC system, the latest bill then appears. Check the consumer name, billing month and due date before paying."
      },
      {
        "q": "I live in Abbottabad. Should I still use the PESCO page?",
        "a": "Probably not. The Hazara region, including Abbottabad, moved from PESCO to HAZECO with effect from 1 July 2025. Look at the company name printed on your most recent bill and use that company's duplicate-bill route. Older PESCO-branded bills from the area may no longer reflect your current connection."
      },
      {
        "q": "What is the difference between the reference number and consumer ID?",
        "a": "The reference number contains 14 digits, sits at the top-left of the bill, and is required to fetch the duplicate online; omit any R or U letter beside it. The consumer ID is a separate 10-digit identifier for the connection and cannot be used in its place."
      },
      {
        "q": "Can I pay a PESCO bill through JazzCash or Easypaisa?",
        "a": "Yes, both wallets work. In the app's bill-payment section, choose electricity, select PESCO and enter the 14-digit reference number. Confirm that the displayed consumer name and amount match your duplicate bill before authorising payment, and keep the digital receipt until the next bill shows the amount adjusted."
      },
      {
        "q": "What extra amount applies if I pay late?",
        "a": "A late payment surcharge of 10% is added when payment is made after the due date. Your bill prints the higher amount payable after that date, so pay that figure in full. Paying only the original total leaves a shortfall that may return as arrears next month."
      },
      {
        "q": "How do I register a PESCO complaint?",
        "a": "Call 118, the toll-free electricity helpline available 24 hours a day, or contact PESCO directly on 091-9212010. You can also use the SMS service on 8118 or lodge an online complaint at ccms.pitc.com.pk. Write down the complaint reference you receive so later follow-up is easier."
      }
    ]
  },
  "hazeco": {
    "intro": "Hazara Electric Supply Company, known to most households simply as HAZECO, supplies electricity across the Hazara belt, including Abbottabad, Mansehra, Haripur, Battagram and Kohistan. If a printed HAZECO bill has gone missing, arrived damaged, or never reached your home, you do not need to visit an office just to learn what you owe. A duplicate copy can be viewed online through the PITC bill portal at bill.pitc.com.pk, and the same result can be checked on this page before you pay. Keep your reference number ready, confirm the amount and due date carefully, then settle through a bank, JazzCash, Easypaisa or a banking app. Checking early protects you from a late-payment surcharge and gives you time to question any charge that looks wrong.",
    "sections": [
      {
        "h": "Finding Your 14-Digit Reference Number",
        "paras": [
          "Every HAZECO connection carries its own 14-digit reference number, and that number is the key to an online duplicate bill. Look at the top-left corner of any earlier printed bill, where the reference is shown in a boxed area. When typing it into the checker, leave out the opening R or U letters and enter only the digits, exactly as printed, without spaces or dashes. A single transposed digit will either return no record or, worse, open somebody else's bill, so read the number back once before pressing search. The same bill also carries a separate 10-digit consumer ID, which identifies the connection for other enquiries but is not a substitute for the full reference when fetching a duplicate.",
          "Families sharing one meter should agree on a single place where the reference lives, perhaps a note on the fridge or a saved contact, so nobody depends on finding last month's envelope. When a tenant moves out, hand the number over in writing; the next occupant can then check the first bill without visiting an office."
        ],
        "list": [
          "Reference number: 14 digits, top-left of an old bill",
          "Omit the leading R or U when typing it online",
          "Consumer ID: a different 10-digit number on the same bill",
          "Save a photo of the reference for future months"
        ]
      },
      {
        "h": "Lost Bill? Fetch a Duplicate Before the Due Date",
        "paras": [
          "Paper bills get soaked in monsoon rain, misplaced during a house move, or delivered to the wrong street in hilly neighbourhoods where addresses repeat. None of that changes your obligation to pay by the printed due date, which is why the online duplicate matters. Enter the reference, complete the security code shown on the portal exactly as displayed, and the current bill appears with its amount, due date and billing month. If the security code is hard to read, refresh it rather than guessing, because repeated wrong entries only waste time. Once the bill opens, download the PDF or print a clean copy for your records, and keep that file until the payment reflects in the following month.",
          "Check the duplicate as soon as the billing month ends rather than waiting for the paper copy to travel through hill roads and village delivery rounds. Early checking leaves room to compare the meter reading, arrange funds, or raise a dispute while there is still time before the due date printed on the bill."
        ],
        "list": [
          "Open bill.pitc.com.pk or use the checker above",
          "Type the 14-digit reference without R or U",
          "Enter the security code exactly as shown",
          "Download the PDF or print the duplicate"
        ]
      },
      {
        "h": "Where HAZECO Supplies Electricity",
        "paras": [
          "HAZECO serves the Hazara region from its base in Abbottabad, covering towns and villages across Mansehra, Haripur, Battagram and Kohistan, among other areas in its licensed territory. Mountainous terrain and long rural feeders mean restoration after storms can take longer in remote valleys than in Abbottabad city, so knowing the right complaint channel matters as much as knowing your bill. One caution for older connections: some long-standing consumers still hold bills originally issued under PESCO. If your old bill carries a different company's name, check that bill on the issuing company's page rather than forcing the reference into the HAZECO checker, because each distribution company maintains its own records and a mismatch will simply return nothing useful.",
          "New housing schemes on the edges of Abbottabad and Haripur sometimes receive bills under names that differ slightly from property documents. If the name on your duplicate looks unfamiliar, compare the consumer ID and address before paying, and ask the company to correct records rather than letting a mismatch grow into a dispute later."
        ],
        "list": [
          "Main areas: Abbottabad, Mansehra, Haripur",
          "Also serving Battagram and Kohistan",
          "Old PESCO-issued bills: use the issuing company's page",
          "Company website: hazeco.com.pk"
        ]
      },
      {
        "h": "Paying Through Banks, JazzCash, Easypaisa and Apps",
        "paras": [
          "Once you have the duplicate, payment does not require a trip to a HAZECO office. Banks accept bill payments over the counter and through their mobile apps, while JazzCash and Easypaisa let you pay from a phone or through a local agent using the reference number. Whichever channel you choose, enter the reference slowly and confirm that the consumer name and amount on the confirmation screen match your bill before you approve. Keep the transaction receipt or screenshot until the next bill arrives showing no arrears. Paying a few days before the deadline is wise in areas where connectivity drops during bad weather, because a failed last-minute attempt still leaves the surcharge running against your account.",
          "Shopkeepers in busy bazaars often pay through agents during trading hours, which is convenient but makes the receipt essential. Ask the agent to write the reference number on the slip, check the amount against your duplicate, and photograph the receipt before leaving the counter so proof survives even if the paper fades."
        ],
        "list": [
          "Bank counter or bank mobile app",
          "JazzCash app or agent",
          "Easypaisa app or agent",
          "Always verify name and amount before confirming"
        ]
      },
      {
        "h": "Late Surcharge, Arrears, FPA and Slab Charges",
        "paras": [
          "Missing the due date adds a late-payment surcharge of 10 percent to the bill, turning a manageable amount into a heavier one for no benefit. Unpaid balances also roll forward as arrears on the next bill, so a skipped month quietly compounds. Two other lines often confuse consumers: fuel price adjustment, or FPA, which reflects changes in generation fuel costs and can raise or lower a bill, and the slab system, where units are priced in blocks and heavier consumption falls into costlier slabs. Reading these lines separately helps you see whether a high bill came from your own usage, an adjustment, or old arrears rather than guessing.",
          "Comparing units consumed month to month is more revealing than comparing rupees alone, because adjustments and slab changes distort the total. Note the reading when the meter reader visits, then match it against the bill; a large unexplained gap is exactly the evidence a billing complaint needs to be taken seriously."
        ],
        "list": [
          "Late payment adds a 10 percent surcharge",
          "Arrears carry forward to the next bill",
          "FPA reflects fuel cost changes",
          "Higher slabs charge more per unit"
        ]
      },
      {
        "h": "Complaints, SMS Alerts and Peak-Hour Saving",
        "paras": [
          "For faults, outages or billing disputes, call the nationwide 118 helpline, which is toll-free and staffed around the clock, or contact HAZECO directly on 0992-9310124. Written complaints can also be lodged through the CCMS portal at ccms.pitc.com.pk, which gives you a trackable record. To receive bill and outage alerts by text, register through the SMS service on 8118. Finally, shifting heavy loads away from peak hours trims cost and eases strain on feeders: peak time runs 5 to 9pm from December to February, 6 to 10pm from March to May, 7 to 11pm from June to August, and 6 to 10pm from September to November.",
          "During winter, electric heaters push many Hazara homes into higher slabs, so running them through the evening peak is doubly expensive. Preheating rooms earlier, sealing draughty windows, and switching heaters off before bed protect both the bill and the neighbourhood transformer that everyone on the street depends upon during cold nights."
        ],
        "list": [
          "Helpline 118: toll-free, 24 hours",
          "HAZECO direct: 0992-9310124",
          "Complaints portal: ccms.pitc.com.pk",
          "SMS alerts: 8118"
        ]
      },
      {
        "h": "Planning Heating and Hot Water in Hazara Hill Homes",
        "paras": [
          "Cold evenings shape electricity use across Abbottabad, Mansehra, Haripur, Battagram and Kohistan, where a house may need room heating and hot water at the very hours everyone returns home. Instead of switching every appliance on together, plan the order. Warm the room that is actually occupied, close doors to unused spaces, and let bedding, curtains and suitable clothing do part of the work. A heater left running in an empty room adds units without adding comfort, so brief, deliberate use usually serves a family better than heating the whole house all night.",
          "The geyser deserves the same discipline. Heat water for the morning or evening need rather than keeping it ready around the clock, check that taps and pipes are not leaking warmed water away, and avoid running the geyser, heater, iron and water pump at the same moment where you can stagger them. If several people bathe one after another, one planned heating period may cover the household; if bathing times are scattered, shorter separate periods may avoid long standby losses. Note which routine your home follows for a week, read the meter at a fixed time, and compare a careful week with an unplanned one before blaming the tariff alone.",
          "Timing completes the plan. The peak windows are 5-9 in December to February, 6-10 in March to May, 7-11 in June to August, and 6-10 in September to November. In the coldest months, that evening window overlaps exactly with heating and hot-water demand, so shifting laundry, ironing, pumping and other flexible jobs outside it can reduce pressure during the busiest hours, especially where time-of-use metering applies. Keep the routine realistic for mountain weather: comfort and health come first, but sequencing appliances, heating only occupied rooms and switching off promptly can keep a hill home warm without letting winter units drift upward unnoticed."
        ]
      }
    ],
    "urdu": [
      "ہزارہ الیکٹرک سپلائی کمپنی (HAZECO) ایبٹ آباد، مانسہرہ، ہری پور، بٹگرام اور کوہستان میں بجلی فراہم کرتی ہے۔",
      "ڈپلیکیٹ بل کے لیے پرانے بل کے اوپر بائیں جانب درج 14 ہندسوں کا ریفرنس نمبر استعمال کریں اور شروع کے R یا U کو شامل نہ کریں۔",
      "بل بینک، جاز کیش، ایزی پیسہ یا بینکنگ ایپ سے ادا کیا جا سکتا ہے؛ آخری تاریخ گزرنے پر 10 فیصد اضافی چارج لگتا ہے۔",
      "شکایت کے لیے مفت ہیلپ لائن 118 پر کال کریں یا HAZECO سے 0992-9310124 پر رابطہ کریں، اور ایس ایم ایس الرٹس کے لیے 8118 استعمال کریں۔"
    ],
    "faqs": [
      {
        "q": "How do I check my HAZECO duplicate bill online?",
        "a": "Enter your 14-digit reference number, without the leading R or U, into the checker on this page or at bill.pitc.com.pk, then type the security code exactly as shown. Your current bill opens with the amount, due date and billing month, ready to download as a PDF or print for payment."
      },
      {
        "q": "Where is the reference number on my HAZECO bill?",
        "a": "It sits in the top-left corner of any printed bill, inside a boxed area, and runs to fourteen digits. Do not confuse it with the separate 10-digit consumer ID printed elsewhere on the bill, because the duplicate-bill checker needs the full reference number to find your current record correctly."
      },
      {
        "q": "My old bill says PESCO. Can I still check it here?",
        "a": "If your earlier bill was issued under PESCO, check it on the issuing company's page instead of the HAZECO checker. Each distribution company keeps its own consumer records, so entering a reference into the wrong company's system usually returns no result even when the number itself has been typed correctly."
      },
      {
        "q": "What happens if I pay my HAZECO bill late?",
        "a": "A late-payment surcharge of 10 percent is added once the due date passes, and any unpaid balance carries forward as arrears on the following bill. Paying through a bank, JazzCash, Easypaisa or a banking app a few days early avoids both the surcharge and last-minute connectivity problems during bad weather."
      },
      {
        "q": "How do I complain about a HAZECO fault or wrong bill?",
        "a": "Call 118, the toll-free helpline available twenty-four hours a day, or reach HAZECO directly on 0992-9310124. For a written, trackable complaint, use the CCMS portal at ccms.pitc.com.pk. Keep your reference number and consumer ID handy so staff can locate your connection without delay during the call."
      },
      {
        "q": "Can I get HAZECO bill alerts by SMS?",
        "a": "Yes. Register through the SMS service on 8118 to receive bill and outage alerts on your mobile phone. Alerts help you notice a new bill even when the paper copy is delayed, giving you time to fetch a duplicate online and pay before the due date and its surcharge arrive."
      }
    ]
  },
  "hesco": {
    "intro": "Hyderabad Electric Supply Company, or HESCO, keeps the lights on across much of lower Sindh, from Hyderabad city to Mirpurkhas, Nawabshah, Thatta and Badin. Summer demand in this region is fierce, bills climb quickly, and a missing paper bill can leave a family guessing at a large amount. The safer habit is to pull a duplicate copy online through bill.pitc.com.pk, or check it right here, the moment the billing month closes. With the amount and due date confirmed, you can pay through a bank, JazzCash, Easypaisa or a mobile banking app, keep the receipt, and challenge any line that does not match your meter reading.",
    "sections": [
      {
        "h": "HESCO's Coverage Across Lower Sindh",
        "paras": [
          "HESCO's network stretches from Hyderabad, its home city, through Mirpurkhas and Nawabshah to the coastal districts of Thatta and Badin, serving dense urban neighbourhoods, market towns and far-flung agricultural connections. Long rural feeders and extreme summer heat make both supply and billing sensitive subjects here, which is why accurate records matter. When you fetch a duplicate, first confirm the consumer name and address on screen belong to your connection; in joint-family homes and rented shops, several meters may sit under similar names. The company's own website, hesco.gov.pk, carries official notices, while day-to-day bill checking runs through the shared PITC portal used by distribution companies across Pakistan.",
          "Coastal humidity around Thatta and Badin fades printed bills quickly, another reason to keep a digital copy. A PDF stored on your phone remains readable years later, and sharing it with family members who help pay the bill avoids the confusion of forwarding blurred photographs of a damaged paper copy each month."
        ],
        "list": [
          "Core city: Hyderabad",
          "Also serving Mirpurkhas and Nawabshah",
          "Coastal districts: Thatta and Badin",
          "Official website: hesco.gov.pk"
        ]
      },
      {
        "h": "Ways to Pay: Bank, JazzCash, Easypaisa or App",
        "paras": [
          "Paying a HESCO bill no longer means queueing in the heat. Any bank branch can accept payment over the counter, and most banks let you pay from their mobile app in under a minute. JazzCash and Easypaisa work just as well, either from your own phone or through a neighbourhood agent if you prefer cash. The one detail that must be perfect is the 14-digit reference number, because payment systems post money against that number, not against your name. Before confirming, check that the screen shows your name and the exact bill amount, then save the receipt or screenshot until the next bill proves the payment landed.",
          "Small traders in Hyderabad's markets should match every app payment to the exact reference of the shop meter, not the home connection. Paying the wrong meter is a common and frustrating mistake when several connections sit in one banking app, and reversing such a payment takes far longer than the careful check beforehand."
        ],
        "list": [
          "Bank branch counter payment",
          "Mobile banking apps",
          "JazzCash by phone or agent",
          "Easypaisa by phone or agent"
        ]
      },
      {
        "h": "The Reference Number and Security Code, Explained",
        "paras": [
          "Look at the top-left corner of an old HESCO bill and you will find the 14-digit reference number that unlocks the online duplicate. Type only the digits, dropping the R or U printed at the front, and avoid spaces. The portal then asks for a security code, a short set of characters shown on screen that proves a person, not a script, is making the request. Copy it carefully; if the characters are unclear, refresh for a new code instead of guessing repeatedly. Note that the 10-digit consumer ID elsewhere on the bill serves other enquiries and will not open the duplicate on its own, so keep both numbers saved separately in your phone.",
          "If the portal rejects your entry, slow down before assuming the record is missing. Most failures trace back to an R or U left in the number, a swapped digit, or a security code copied from an earlier, expired screen. Refresh the page, retype the reference from the bill itself, and try once more."
        ],
        "list": [
          "Reference: 14 digits, top-left corner",
          "Leave out the opening R or U",
          "Security code: copy exactly, refresh if unclear",
          "Consumer ID: separate 10-digit number"
        ]
      },
      {
        "h": "Arrears, Fuel Adjustment and Why Slabs Matter",
        "paras": [
          "A HESCO bill that suddenly jumps usually has an explanation printed on it. Arrears mean an earlier balance went unpaid and has been added again. Fuel price adjustment, shortened to FPA, passes through changes in the cost of generating electricity and may push a bill up or pull it down. Slab pricing means the first block of units costs less per unit than later blocks, so air-conditioning through a Sindh summer can push consumption into expensive territory quickly. Reading each line before paying tells you whether to simply pay, reduce usage, or dispute a reading. Ignoring a disputed bill entirely only adds the 10 percent late surcharge on top.",
          "Households running air-conditioners should watch the slab boundary as carefully as the thermostat. A few extra units can move a noticeable share of consumption into a costlier block, so cleaning filters, shading west-facing windows, and setting a moderate temperature often save more than families expect during the long Sindh summer season."
        ],
        "list": [
          "Arrears: unpaid balance carried forward",
          "FPA: fuel cost adjustment, up or down",
          "Slabs: heavier use, costlier units",
          "Late payment: 10 percent surcharge"
        ]
      },
      {
        "h": "Downloading the PDF and Keeping Proof",
        "paras": [
          "Once the duplicate opens, download it as a PDF rather than relying on a screenshot that may crop out the due date or reference. A clean PDF prints neatly at home or at a photocopy shop, and banks and agents accept the printed duplicate for payment just like the original. Store the file with your payment receipt in a single folder on your phone, month by month. That small archive becomes valuable if a future bill wrongly shows arrears, because you can produce the exact bill and its matching receipt together. Landlords and tenants especially benefit, since a shared PDF settles arguments about who owed what, and when, without anyone visiting an office.",
          "Tenants taking a house in Mirpurkhas or Nawabshah should photograph the meter and the latest bill on the day they move in. That dated record separates their consumption from the previous occupant's arrears and prevents an inherited balance from becoming an argument at the end of the first month."
        ],
        "list": [
          "Download the full PDF duplicate",
          "Print it for bank or agent payment",
          "File it with the payment receipt",
          "Keep monthly records for disputes"
        ]
      },
      {
        "h": "Complaints on 118, SMS on 8118 and Peak Hours",
        "paras": [
          "When supply fails or a bill looks wrong, call 118 first; the helpline is toll-free and answers around the clock for consumers of every distribution company. HESCO can also be reached directly on 022-9260161, and formal complaints can be filed and tracked at ccms.pitc.com.pk. Registering for SMS alerts through 8118 means new-bill and outage messages reach your phone even if the paper bill does not. To soften summer bills, move washing, ironing and water pumping away from peak hours, which run 5 to 9pm in December to February, 6 to 10pm in March to May, 7 to 11pm in June to August, and 6 to 10pm in September to November.",
          "When reporting a fault, describe the location with a recognisable landmark and mention whether neighbours are affected too. That detail helps crews judge whether the problem sits in your service line or on the wider feeder, and a clear report through 118 or CCMS usually reaches the right team faster."
        ],
        "list": [
          "Helpline 118: free, day and night",
          "HESCO direct: 022-9260161",
          "Track complaints: ccms.pitc.com.pk",
          "SMS alerts: 8118"
        ]
      }
    ],
    "urdu": [
      "حیدرآباد الیکٹرک سپلائی کمپنی (HESCO) حیدرآباد، میرپورخاص، نواب شاہ، ٹھٹہ اور بدین سمیت زیریں سندھ میں بجلی فراہم کرتی ہے۔",
      "آن لائن ڈپلیکیٹ بل کے لیے 14 ہندسوں کا ریفرنس نمبر درج کریں، شروع کے R یا U کو چھوڑ دیں، اور سیکیورٹی کوڈ درست لکھیں۔",
      "بل کی ادائیگی بینک، جاز کیش، ایزی پیسہ یا موبائل ایپ سے ممکن ہے؛ تاخیر پر 10 فیصد سرچارج عائد ہوتا ہے۔",
      "شکایت کے لیے 118 پر مفت کال کریں، HESCO سے 022-9260161 پر رابطہ کریں، اور ایس ایم ایس الرٹس کے لیے 8118 پر رجسٹر ہوں۔"
    ],
    "faqs": [
      {
        "q": "How can I get a duplicate HESCO bill without visiting an office?",
        "a": "Use the checker on this page or visit bill.pitc.com.pk, enter your 14-digit reference number without the leading R or U, and complete the security code. The current bill appears immediately, and you can download the PDF, print it, and pay through any bank, JazzCash, Easypaisa or banking app."
      },
      {
        "q": "What is the difference between the reference number and consumer ID?",
        "a": "The reference number has fourteen digits, sits at the top-left of the bill, and is what the duplicate-bill checker and payment systems use. The consumer ID is a separate ten-digit number for identifying your connection in other enquiries, so saving both, clearly labelled, prevents confusion every month."
      },
      {
        "q": "Why is my HESCO bill higher than last month?",
        "a": "Check the printed lines before assuming an error. Arrears add an unpaid earlier balance, fuel price adjustment reflects generation fuel costs, and slab pricing charges more per unit as consumption rises. Comparing units used, not just rupees, against last month usually shows whether usage or an adjustment caused the increase."
      },
      {
        "q": "What is the late-payment charge on a HESCO bill?",
        "a": "Paying after the due date adds a surcharge of 10 percent, and the unpaid amount then appears as arrears on the next bill. Fetching the duplicate online as soon as the month closes, then paying by bank, JazzCash, Easypaisa or app, keeps you safely ahead of that deadline."
      },
      {
        "q": "Which number should I call for a HESCO complaint?",
        "a": "Dial 118 for the toll-free, round-the-clock helpline, or contact HESCO directly on 022-9260161 for company-specific help. If you want a written record you can track, file the complaint at ccms.pitc.com.pk and keep the reference number and consumer ID ready for whichever channel you choose to use."
      },
      {
        "q": "How do peak hours affect my HESCO bill?",
        "a": "Electricity demand and cost pressure rise during peak hours, so shifting heavy appliances outside them helps control consumption. Peak time is 5 to 9pm from December to February, 6 to 10pm from March to May, 7 to 11pm from June to August, and 6 to 10pm from September to November."
      }
    ]
  },
  "sepco": {
    "intro": "Sukkur Electric Power Company, widely called SEPCO, distributes electricity across upper Sindh, including Sukkur, Larkana, Shikarpur, Jacobabad and Dadu. In districts where summer temperatures soar and a single month's bill can strain a household budget, losing the paper bill is more than an inconvenience. Fortunately, a duplicate is available online through the PITC portal at bill.pitc.com.pk, and you can check it on this page with nothing more than your reference number. Confirm the amount, note the due date, pay through a bank, JazzCash, Easypaisa or an app, and keep the receipt safe. A two-minute check each month prevents surcharges, arrears and needless trips.",
    "sections": [
      {
        "h": "When the Paper Bill Never Arrives",
        "paras": [
          "Bills go astray for ordinary reasons: a locked gate, a new tenant, a delivery round cut short by extreme heat. Your payment deadline, however, does not move. The duplicate-bill service exists precisely for this gap. Open the checker, type the 14-digit reference number from any previous bill, and enter the security code displayed on screen to prove the request is genuine. If the code is distorted or unreadable, refresh it and try the fresh one rather than guessing. Within moments the current bill shows the amount payable, the due date and the billing period. Download the PDF or print it, because a printed duplicate is accepted for payment everywhere the original would be.",
          "Farmers and tube-well operators around Larkana and Shikarpur should keep the reference for each connection separately labelled, because agricultural and domestic meters are easy to confuse at payment time. A notebook by the meter, backed up by a phone photograph, keeps every connection's bills and receipts matched to the right account."
        ],
        "list": [
          "Missing bill does not extend the due date",
          "Enter the 14-digit reference number",
          "Complete the security code carefully",
          "Download or print the duplicate"
        ]
      },
      {
        "h": "Understanding Arrears, FPA, Slabs and the Late Charge",
        "paras": [
          "Four lines explain most SEPCO bill surprises. Arrears are last month's unpaid balance returning on this month's bill. FPA, the fuel price adjustment, moves with the cost of fuel used to generate power, sometimes adding to your total and sometimes reducing it. Slab rates price units in blocks, so the more electricity a home consumes, the more each additional unit can cost, which is why fans and air-conditioners running through a Jacobabad summer change bills so sharply. Finally, paying after the due date attracts a 10 percent late-payment surcharge. Separating these lines tells you whether the answer is payment, conservation, or a formal complaint about the reading.",
          "A bill that looks unusually low deserves the same scrutiny as a high one, since an estimated or missed reading often returns as a correction later. Checking the duplicate monthly and comparing units with your own meter reading smooths those surprises and keeps the household budget predictable through the year."
        ],
        "list": [
          "Arrears: previous unpaid balance",
          "FPA: fuel price adjustment line",
          "Slabs: costlier blocks at higher use",
          "Late surcharge: 10 percent"
        ]
      },
      {
        "h": "Paying SEPCO Bills Without the Queue",
        "paras": [
          "Every major payment channel accepts SEPCO bills. Banks take payment at the counter and through mobile banking apps, while JazzCash and Easypaisa let you pay from a basic phone, a smartphone app, or a local agent's shop in your bazaar. The reference number is what routes your money to the right connection, so type all fourteen digits slowly and confirm the consumer name and amount shown before approving. Agents should hand you a printed receipt; app payments should be screenshotted. Hold on to that proof until the next bill arrives without arrears, because the receipt is your evidence if a payment is ever posted late or to the wrong account.",
          "Agent payments suit consumers without smartphones, but the receipt must show the correct reference and amount before you walk away. In smaller towns, keep receipts in one envelope by month; if arrears ever appear despite payment, that envelope becomes the fastest route to getting the record corrected."
        ],
        "list": [
          "Bank counter or banking app",
          "JazzCash app or agent",
          "Easypaisa app or agent",
          "Keep the receipt or screenshot"
        ]
      },
      {
        "h": "Where the Reference Number Hides",
        "paras": [
          "On a printed SEPCO bill, the reference number sits at the top-left, and it runs to fourteen digits. When checking online, omit the R or U that precedes those digits and enter the number without spaces. Many consumers confuse it with the 10-digit consumer ID printed elsewhere on the bill; that shorter number identifies the connection for general enquiries but cannot fetch the duplicate by itself. The simplest safeguard is to photograph the top of an old bill and save the image in your phone, or note both numbers in a contacts entry for the connection. Renters should do this on moving in, before the first bill is due.",
          "When saving the reference in your phone, include the consumer name exactly as printed, because payment apps display that name for confirmation. Seeing the expected name on screen is your final safeguard against sending money to a stranger's connection with a similar-looking number during a hurried payment at month end."
        ],
        "list": [
          "Top-left corner of the printed bill",
          "Fourteen digits, omit R or U online",
          "Consumer ID is a separate 10 digits",
          "Photograph an old bill for safekeeping"
        ]
      },
      {
        "h": "SEPCO's Territory and Peak-Hour Timing",
        "paras": [
          "SEPCO's licensed area covers Sukkur and Larkana divisions and beyond, reaching Shikarpur, Jacobabad and Dadu among its districts in upper Sindh. Its official website is sepco.com.pk, where company notices appear, while duplicate bills are served through the shared PITC system. Because this region's summers are among Pakistan's hottest, when you run heavy appliances matters. Peak hours fall from 5 to 9pm between December and February, 6 to 10pm between March and May, 7 to 11pm between June and August, and 6 to 10pm between September and November. Shifting pumping, washing and ironing outside those windows eases both your bill and the local feeder.",
          "Water pumping is one of the easiest loads to move outside peak hours in Sukkur and Dadu homes. Filling overhead tanks earlier in the day, then relying on stored water through the evening, trims peak consumption without any loss of comfort for the family during the hottest part of the year."
        ],
        "list": [
          "Main districts: Sukkur, Larkana, Shikarpur",
          "Also Jacobabad and Dadu",
          "Official website: sepco.com.pk",
          "Peak hours change with the season"
        ]
      },
      {
        "h": "Getting Help: 118, Direct Line, CCMS and SMS",
        "paras": [
          "For outages, sparking wires, or a bill you believe is wrong, start with 118, the toll-free helpline that operates twenty-four hours a day across Pakistan. SEPCO's own number is 071-9310801 for direct company contact. If you prefer a written trail, lodge the complaint at ccms.pitc.com.pk and note the tracking details it gives you. Registering through the SMS service on 8118 adds another safety net, sending bill and outage alerts to your mobile so a delayed paper bill never becomes a late payment. Whichever route you take, quote the reference number and consumer ID; staff can pull up your connection far faster with those two numbers in hand.",
          "Elderly consumers who find apps difficult can ask a trusted family member to register the SMS alerts on 8118 and check the duplicate each month. That simple arrangement ensures no bill depends solely on paper delivery, and the due date is never missed simply because an envelope went astray."
        ],
        "list": [
          "Helpline 118: toll-free, 24/7",
          "SEPCO direct: 071-9310801",
          "Written complaints: ccms.pitc.com.pk",
          "SMS alerts: 8118"
        ]
      },
      {
        "h": "Keeping Summer Cooling and Payments Under Control in Upper Sindh",
        "paras": [
          "Summer in Sukkur, Larkana, Shikarpur, Jacobabad and Dadu puts cooling at the centre of the electricity bill. Fans, coolers and air conditioners may run for long stretches, and small habits decide how hard they work. Shade sun-facing windows during the hottest part of the day, keep doors of cooled rooms shut, clean or check filters and cooler pads as the appliance instructions allow, and switch cooling off in rooms nobody is using. Cooling one occupied room properly is generally kinder to the meter than running several units weakly across an open house.",
          "Checking the bill early turns that effort into something you can measure. As soon as a new bill is available, look at the units, the billing period and the due date rather than waiting for the paper copy to reach you or for the final day to approach. Compare the units with the previous month and with your own meter readings if you keep them, remembering that a longer billing cycle or a hotter spell can lift the total. Early checking also leaves time to query anything you do not understand through official channels instead of discovering a problem when payment is already urgent.",
          "Avoiding arrears is mostly a matter of not letting one difficult month roll into the next. Note the due date where the household will see it, set aside money for the bill before discretionary spending in peak summer, and pay through a channel that gives you a receipt you can keep. After paying, check the following bill to confirm no unexplained balance has been carried forward. If a bill is genuinely hard to settle, contact SEPCO through its official channels promptly and ask what options exist, rather than staying silent while further charges and the next month's cooling costs build on top of the old amount."
        ]
      }
    ],
    "urdu": [
      "سکھر الیکٹرک پاور کمپنی (SEPCO) سکھر، لاڑکانہ، شکارپور، جیکب آباد اور دادو سمیت بالائی سندھ میں بجلی فراہم کرتی ہے۔",
      "اگر کاغذی بل نہ ملے تو پرانے بل سے 14 ہندسوں کا ریفرنس نمبر لے کر آن لائن ڈپلیکیٹ بل حاصل کریں اور پی ڈی ایف محفوظ کر لیں۔",
      "ادائیگی بینک، جاز کیش، ایزی پیسہ یا بینکنگ ایپ سے کی جا سکتی ہے؛ مقررہ تاریخ کے بعد 10 فیصد اضافی چارج لگتا ہے۔",
      "شکایت کے لیے 118 پر مفت کال کریں، SEPCO سے 071-9310801 پر رابطہ کریں، اور ایس ایم ایس الرٹس کے لیے 8118 استعمال کریں۔"
    ],
    "faqs": [
      {
        "q": "How do I check my SEPCO bill online with the reference number?",
        "a": "Open the checker on this page or bill.pitc.com.pk, type the 14-digit reference number from the top-left of an old bill without its leading R or U, and enter the security code shown. Your current bill, amount and due date appear at once, ready to download or print."
      },
      {
        "q": "I lost my SEPCO bill. What should I do first?",
        "a": "Do not wait for a replacement paper copy, because the due date still applies. Fetch the duplicate online using your reference number, download the PDF or print it, and pay through a bank, JazzCash, Easypaisa or a banking app. Keeping a photo of an old bill prevents this problem recurring."
      },
      {
        "q": "Why does my SEPCO bill show arrears and FPA?",
        "a": "Arrears mean a previous balance remained unpaid and has been added to the current bill. FPA is the fuel price adjustment, reflecting changes in generation fuel costs, and it can raise or lower the total. Slab pricing also matters, since heavier consumption is charged in costlier unit blocks."
      },
      {
        "q": "What happens if I miss the SEPCO due date?",
        "a": "A late-payment surcharge of 10 percent is added, and the unpaid balance carries into the next bill as arrears. Checking the duplicate online early each month and paying by bank, JazzCash, Easypaisa or app, with the receipt saved, is the simplest way to avoid both penalties entirely."
      },
      {
        "q": "How do I register a complaint with SEPCO?",
        "a": "Call 118, the toll-free helpline available twenty-four hours a day, or phone SEPCO directly on 071-9310801. For a trackable written complaint, use ccms.pitc.com.pk. Have your 14-digit reference number and 10-digit consumer ID ready so your connection can be located quickly by the staff handling it."
      },
      {
        "q": "Can SEPCO send my bill alerts by SMS?",
        "a": "Yes, register through the SMS service on 8118 to receive bill and outage alerts on your mobile phone. The alerts warn you when a new bill is issued even if the paper copy is delayed, giving you time to fetch a duplicate and pay before the due date."
      }
    ]
  },
  "qesco": {
    "intro": "Quetta Electric Supply Company, known across Balochistan simply as QESCO, supplies electricity to Quetta and to towns and districts including Gwadar, Turbat, Khuzdar and Sibi. Distances here are long, and a trip to a subdivision office just to ask for a copy of a bill can take half a day. That is why checking your QESCO duplicate bill online matters: with the reference number printed on any earlier bill, you can open the current month's bill on your phone, confirm the amount and due date, and pay before the late payment surcharge applies. This page explains where to find that number, how the security code works, what each charge on the bill means, and where to complain when something looks wrong.",
    "sections": [
      {
        "h": "Who QESCO serves in Balochistan",
        "paras": [
          "QESCO is the distribution company for Quetta and much of Balochistan, covering coastal Gwadar and Turbat, central Khuzdar, Sibi and the settlements between them. If your meter was installed by QESCO and your old bills carry the QESCO name at the top, this is the company whose duplicate bill you should fetch, even if you now live or work in another city and someone at home reads the meter details to you over the phone.",
          "Coverage matters because a reference number only works on its own company's system. A QESCO reference entered under another DISCO will return nothing, which often makes people think the bill has not been issued yet. Before you retry, check the company name on a previous bill or on the meter itself, then select QESCO and enter the number again carefully."
        ],
        "list": [
          "Head office city: Quetta",
          "Areas named on this page: Gwadar, Turbat, Khuzdar, Sibi and surrounding districts",
          "QESCO helpline: 081-9202211",
          "Official website: qesco.com.pk"
        ]
      },
      {
        "h": "Finding the 14-digit reference number",
        "paras": [
          "Look at the top-left corner of any previous QESCO bill. The long number printed there is your reference number: fourteen digits that identify your connection in the billing system. Some bills print a letter such as R or U just before the digits; leave that letter out and type only the fourteen digits, with no spaces or dashes. One wrong digit opens either no bill at all or, worse, somebody else's bill, so compare the name and address on the result with your own before paying.",
          "Do not confuse the reference number with the 10-digit consumer ID, which is a separate identifier also printed on the bill. For the online duplicate bill check, the fourteen-digit reference is the one you need. If the paper bill is faded, an old paid bill, a photocopy kept for a bank or school file, or a clear photo on a family member's phone will usually show the same number, because it stays with the connection month after month."
        ],
        "list": []
      },
      {
        "h": "Checking the duplicate bill and entering the security code",
        "paras": [
          "Once you have the reference number, open the bill check, choose QESCO, type the fourteen digits and then copy the security code shown beside the box. The security code is a short set of characters displayed as an image; it proves a person, not a program, is making the request. Type it exactly as shown, watching for similar-looking characters such as zero and the letter O, or one and the letter I. If the code is hard to read, refresh it and a new one will appear rather than guessing repeatedly.",
          "After submitting, the current bill should open with your name, address, units consumed, amount payable and due date. This duplicate is the same bill the meter reader would have delivered, so you do not need to wait for the paper copy to pay. The same facility is available through the PITC portal at bill.pitc.com.pk if you prefer going directly to the source. If the new month's bill is not showing yet, it may simply not have been generated for your billing cycle; check again after a day or two instead of assuming a fault."
        ],
        "list": []
      },
      {
        "h": "Reading arrears, FPA and slab charges",
        "paras": [
          "A QESCO bill is more than units multiplied by one rate. Domestic consumption is charged in slabs, meaning the per-unit price rises as monthly usage crosses higher blocks, so a month with heavy use in Quetta's winter or Gwadar's summer can cost noticeably more per unit than a light month. Alongside the energy charge you may see FPA, the fuel price adjustment, which reflects changes in the cost of generating electricity and can add to or reduce the total depending on the month.",
          "Arrears are amounts carried forward from earlier unpaid bills. If you paid late last month, or a payment was made after the next bill was already prepared, the balance can appear as arrears even though you have since paid. Keep the paid receipt and compare dates before paying twice. If the arrears still do not make sense, note the reference number and ask QESCO on 081-9202211 or through the complaint channels below, rather than ignoring the line, because unpaid arrears keep attracting the late surcharge."
        ],
        "list": []
      },
      {
        "h": "Paying on time, the 10% late surcharge and saving a PDF",
        "paras": [
          "Pay the amount shown as payable within the due date, through your bank, mobile or internet banking, or an authorised payment outlet that accepts electricity bills, using the same reference number. Paying after the due date adds a late payment surcharge of 10% on the unpaid amount, which is why fetching the duplicate early in the month is worthwhile even if the paper bill has not reached a far-off village. In areas where banking access is limited, checking the bill as soon as it is issued leaves time to arrange payment before the deadline.",
          "When the duplicate bill opens, save or print it as a PDF before closing the page. A saved PDF is proof of the amount and due date for that month, helps if a payment is ever disputed, and is often asked for as address evidence. Keep the payment receipt with it. Naming the file with the month and year, for example by the billing month shown on the bill, makes a full year of records easy to find later."
        ],
        "list": []
      },
      {
        "h": "Lost bills, complaints, SMS alerts and peak hours",
        "paras": [
          "If the paper bill is lost, torn or never delivered, nothing is actually lost: the duplicate check above replaces it, and the reference number from any older bill is enough. If you have no old bill at all, note the consumer details from the meter and contact QESCO on 081-9202211, or call the nationwide electricity helpline 118, which is toll-free and staffed 24/7, for guidance on recovering your reference number. For billing or supply complaints, you can also use the PITC complaint portal at ccms.pitc.com.pk, and keep the complaint reference you are given so you can follow up.",
          "Two habits save money and stress. First, register for bill alerts through the SMS service on 8118 so a message reminds you when a new bill is issued and when the due date approaches. Second, shift heavy appliances away from peak hours, when electricity is priced highest for time-of-use consumers: 5–9pm from December to February, 6–10pm from March to May, 7–11pm from June to August, and 6–10pm from September to November. Finally, save your fourteen-digit reference number in your phone contacts under QESCO, so next month's check takes seconds instead of a search through old papers."
        ],
        "list": []
      },
      {
        "h": "Checking Your QESCO Bill Before a Long Journey Across Balochistan",
        "paras": [
          "Distance shapes everyday planning in the QESCO region. A family may live in Quetta while work, study or relatives take them toward Khuzdar or Sibi, and a journey to Turbat or Gwadar can keep someone away from home for many days at a stretch. Paper bills left at an empty house, or handed to a neighbour after the due date has passed, are easy to miss in that pattern. Checking the bill online before departure removes that uncertainty, because you can see whether a new bill has been issued, what amount is payable, and which date it must be settled by.",
          "Make the check part of packing. A day or two before leaving, open your latest bill with the reference number from a previous copy, note the due date in your phone calendar, and save a clear screenshot or printed copy with your travel documents. If the due date falls during the trip, either pay before you leave where the bill is already available or agree in advance with one trusted person at home who will pay it, and leave that person the reference number and the exact amount. Keep bank passwords and one-time codes to yourself; nobody needs them to settle a bill for you.",
          "When you return, close the loop instead of assuming everything was handled. Match the payment receipt against the bill you checked, confirm the following month carries no unexplained carried-forward amount, and note the meter reading if the house stood empty, since a closed home should normally show only minimal use from anything left running. For the next journey, build in a small buffer: check earlier, travel with the reference number saved offline, and treat the due date with the same seriousness as a bus departure, because in a region of long distances, small advance planning prevents most bill problems."
        ]
      }
    ],
    "urdu": [
      "کوئٹہ الیکٹرک سپلائی کمپنی یعنی کیسکو کوئٹہ کے علاوہ گوادر، تربت، خضدار اور سبی سمیت بلوچستان کے بڑے حصے کو بجلی فراہم کرتی ہے۔ یہاں فاصلے زیادہ ہیں، اس لیے صرف بل کی نقل لینے کے لیے دفتر جانا مشکل ہو سکتا ہے۔ آن لائن ڈپلیکیٹ بل چیک کرنے سے آپ گھر بیٹھے موجودہ مہینے کا بل دیکھ سکتے ہیں، رقم اور آخری تاریخ معلوم کر سکتے ہیں اور تاخیر کے جرمانے سے بچ سکتے ہیں۔",
      "حوالہ نمبر پرانے بل کے اوپر بائیں جانب چھپا ہوتا ہے۔ یہ چودہ ہندسوں پر مشتمل ہوتا ہے؛ اس سے پہلے اگر R یا U لکھا ہو تو وہ حرف شامل نہ کریں۔ دس ہندسوں والا کنزیومر آئی ڈی اس سے الگ ہے۔ نمبر درج کرنے کے بعد ساتھ دکھائی دینے والا سیکیورٹی کوڈ بالکل ویسا ہی لکھیں جیسا نظر آئے، اور اگر پڑھنا مشکل ہو تو نیا کوڈ حاصل کریں۔",
      "بل میں بقایا جات، فیول پرائس ایڈجسٹمنٹ اور سلیب کے حساب سے چارجز شامل ہو سکتے ہیں۔ مقررہ تاریخ کے بعد ادائیگی پر دس فیصد تاخیری سرچارج لگتا ہے، اس لیے بل جلد چیک کر کے وقت پر ادائیگی کریں اور بل کو پی ڈی ایف کی صورت میں محفوظ بھی کر لیں تاکہ ریکارڈ موجود رہے۔",
      "شکایت کے لیے کیسکو کے نمبر 081-9202211 پر رابطہ کریں، یا چوبیس گھنٹے مفت ہیلپ لائن 118 پر کال کریں۔ ایس ایم ایس سروس 8118 سے بل کے الرٹ بھی حاصل کیے جا سکتے ہیں۔ اپنا چودہ ہندسوں والا حوالہ نمبر موبائل میں محفوظ رکھیں تاکہ ہر مہینے بل چیک کرنا آسان رہے۔"
    ],
    "faqs": [
      {
        "q": "How do I check my QESCO duplicate bill online?",
        "a": "Enter the 14-digit reference number from the top-left of an old QESCO bill, leaving out any R or U letter before it, then type the security code shown and submit. The current bill opens with the amount and due date. The same check is available at bill.pitc.com.pk."
      },
      {
        "q": "What if I have lost my QESCO bill and have no old copy?",
        "a": "A lost paper bill is not a problem if you know the reference number from any previous month, a photocopy or a photo. If you have none of these, call QESCO on 081-9202211 or the toll-free 118 helpline, available 24/7, for help recovering your reference number."
      },
      {
        "q": "Why does my QESCO bill show arrears after I already paid?",
        "a": "Arrears are unpaid amounts carried from earlier bills. If you paid after the next bill was already prepared, the balance can still appear even though payment was made. Compare the payment date on your receipt with the bill date, and query any mismatch with QESCO before paying again."
      },
      {
        "q": "How much extra do I pay if my QESCO bill is late?",
        "a": "Paying after the due date adds a late payment surcharge of 10% on the unpaid amount. Checking the duplicate bill early in the month, especially where banking access is limited, gives you time to arrange payment and avoid that extra cost on top of the regular bill."
      },
      {
        "q": "What are QESCO peak hours for time-of-use consumers?",
        "a": "Peak hours run 5–9pm from December to February, 6–10pm from March to May, 7–11pm from June to August, and 6–10pm from September to November. Running heavy appliances outside these hours, where your tariff applies, helps keep the monthly bill lower."
      },
      {
        "q": "How do I complain about a wrong QESCO bill?",
        "a": "Note your 14-digit reference number and the billing month, then call QESCO on 081-9202211, dial the toll-free 118 helpline at any hour, or lodge the complaint through ccms.pitc.com.pk. Keep the complaint reference number you receive so you can follow up until it is resolved."
      }
    ]
  },
  "tesco": {
    "intro": "Tribal Areas Electric Supply Company, shortened to TESCO, is the electricity distributor for the merged tribal districts, serving communities across Khyber, Bajaur, Kurram, Mohmand and Waziristan. In these areas a paper bill can arrive late, get lost on its way to a village, or be misplaced at home, yet the due date does not move. Checking your TESCO duplicate bill online solves that problem: one reference number from an earlier bill opens the current month's bill on a mobile phone, showing the units used, the amount payable and the last date for payment without the late surcharge. Below is how to find that number, use the security code, understand the charges, and get help when the bill looks wrong.",
    "sections": [
      {
        "h": "When the paper bill never arrives",
        "paras": [
          "A missing bill is the most common reason TESCO consumers search for a duplicate. The meter may have been read and the bill generated, but the printed copy never reached the house, or it was damaged or thrown away with old papers. None of that changes what is owed: the billing system already holds the month's charges against your connection, and the duplicate check simply shows you that same record. You do not need the subdivision office to reprint it before you can pay.",
          "What you do need is the reference number, because the online system identifies your connection by that number rather than by name. Families often keep one old paid bill in a file for exactly this purpose. If yours is gone, ask a relative who has paid the bill before, check a photo or photocopy kept for documents, or contact TESCO for help recovering the number, as explained further down this page."
        ],
        "list": []
      },
      {
        "h": "Reference number first, consumer ID second",
        "paras": [
          "On a TESCO bill, the reference number sits at the top-left and runs to fourteen digits. Bills sometimes print a letter such as R or U immediately before those digits; that letter is not part of the number for online checking, so omit it and enter the digits only, without spaces. Read the number back once before submitting, because a single swapped digit either fails or opens another consumer's bill, and paying that bill would not clear your own dues.",
          "The bill also carries a 10-digit consumer ID. It identifies the consumer in company records, but it is not a substitute for the fourteen-digit reference in the duplicate bill check. Keeping the two apart avoids the most frequent failed search. Once the correct bill opens, confirm the name, address and meter details match your connection before going any further."
        ],
        "list": [
          "Reference number: 14 digits, top-left of the bill, omit R or U",
          "Consumer ID: 10 digits, a separate identifier",
          "TESCO helpline: 091-9217065",
          "Official website: tesco.gov.pk"
        ]
      },
      {
        "h": "Areas TESCO covers",
        "paras": [
          "TESCO supplies the former tribal areas now merged into Khyber Pakhtunkhwa, including Khyber, Bajaur, Kurram, Mohmand and Waziristan. If your connection was given by TESCO and earlier bills carry its name, your duplicate bill must be fetched under TESCO, even if you have moved to Peshawar or another city for work and pay the family's bill from there. The reference number travels with the connection, not with the person paying.",
          "Choosing the wrong company is a quiet cause of failed searches. A TESCO reference typed into another DISCO's check returns no result, which can look like the bill has not been issued. If a search fails, first confirm the company name on an old bill, then re-enter the fourteen digits under TESCO before assuming the new bill is still pending for your cycle."
        ],
        "list": []
      },
      {
        "h": "Security code, slabs, FPA and peak hours",
        "paras": [
          "After entering the reference number, copy the security code displayed next to the entry box. It is a short image of characters that stops automated misuse of the portal, and it must match exactly, so take care with look-alike characters and refresh the code if it is unreadable instead of guessing. The same duplicate bill facility is offered through the PITC portal at bill.pitc.com.pk, which is the central source for DISCO bills.",
          "Inside the bill, domestic units are priced in slabs, with higher monthly consumption charged at higher per-unit rates, so a heavy month costs more for each extra unit than a light one. FPA, the fuel price adjustment, is a separate line reflecting generation fuel costs and may raise or lower the total from month to month. For time-of-use consumers, peak hours carry the highest price: 5–9pm in December to February, 6–10pm in March to May, 7–11pm in June to August, and 6–10pm in September to November, so shifting water motors, heaters and other heavy loads outside those windows can trim the bill."
        ],
        "list": []
      },
      {
        "h": "Arrears, paying in time and keeping the PDF",
        "paras": [
          "If earlier dues remain unpaid, they reappear on the new bill as arrears, added to the current month's charges. This can also happen when a payment was made after the next bill had already been prepared, making it look as though you still owe money you have paid. In that case the receipt date settles the question, so keep receipts until the following bill confirms the balance is clear, and raise any stubborn mismatch with TESCO rather than paying the same amount twice.",
          "Pay by the due date through a bank, mobile or internet banking, or an authorised outlet accepting electricity bills, quoting the reference number. Missing the date adds a late payment surcharge of 10% to the unpaid amount, an avoidable cost on top of arrears that may already be building. When the duplicate opens, download or print it as a PDF and store it with the payment receipt; the pair proves what was billed and what was paid if a dispute arises months later."
        ],
        "list": []
      },
      {
        "h": "Complaints, SMS 8118 and saving your reference",
        "paras": [
          "For a bill that seems too high, a meter reading you dispute, or a supply fault, contact TESCO on 091-9217065, call the nationwide toll-free helpline 118 at any hour of the day or night, or file the complaint online at ccms.pitc.com.pk. Whichever route you use, quote the fourteen-digit reference number and keep the complaint number given to you, because follow-up without it usually starts from zero. Note the billing month and the reading shown on the bill before you call, so the person handling the complaint can check the right record immediately.",
          "To avoid depending on paper delivery, use the SMS service on 8118 for bill alerts, so a text message tells you a new bill is ready and reminds you before the due date. Then make the whole routine effortless: save the fourteen-digit reference number in your phone, perhaps in a contact named TESCO Bill, and share it with the family member who usually pays. Next month, checking the duplicate, confirming the amount and paying on time becomes a two-minute job instead of a search through drawers for an old bill."
        ],
        "list": []
      },
      {
        "h": "Sharing a TESCO Reference Number Safely Within the Family",
        "paras": [
          "In many homes across Khyber, Bajaur, Kurram, Mohmand and Waziristan, one electricity connection serves an extended family, and the person who pays the bill may not be the person whose name appears on it. That arrangement works well when the reference number is shared carefully. The reference number simply identifies the connection so the current bill can be viewed and paid, so it can be given to a son, brother or other trusted relative who handles payment. What should never travel with it are bank passwords, one-time codes sent to your phone, or photographs of identity documents that the payer does not actually need.",
          "Tenants and landlords need the same clarity, agreed before the first bill arrives rather than argued over afterwards. Decide who will pay each month, whose responsibility any carried-forward amount is, and how receipts will be shared. On the day a tenant moves in, both sides should photograph the meter reading and keep a copy of the most recent bill, then repeat that simple record when the tenant leaves. If the landlord pays and recovers the amount with rent, the tenant should still receive a copy of each bill and receipt, so the sum requested can always be matched against the printed charges.",
          "Safe sharing also means checking before money moves. Read the reference number digit by digit when it is sent by message, and when the bill opens, confirm that the name and address on it match the home you intend to pay for before completing payment. Afterwards, the payer should send the receipt back to the family group or landlord the same day, labelled with the month it covers. A short note of who paid, on which date, and through which channel prevents double payment and quiet misunderstandings, and it keeps a shared connection running on trust that is backed by records."
        ]
      }
    ],
    "urdu": [
      "ٹرائبل ایریاز الیکٹرک سپلائی کمپنی یعنی ٹیسکو خیبر، باجوڑ، کرم، مہمند اور وزیرستان سمیت ضم شدہ قبائلی اضلاع کو بجلی فراہم کرتی ہے۔ ان علاقوں میں کاغذی بل دیر سے پہنچ سکتا ہے یا گم بھی ہو سکتا ہے، لیکن ادائیگی کی آخری تاریخ نہیں بدلتی۔ آن لائن ڈپلیکیٹ بل چیک کرنے سے آپ موبائل پر موجودہ بل، رقم اور آخری تاریخ دیکھ سکتے ہیں۔",
      "حوالہ نمبر بل کے اوپر بائیں جانب ہوتا ہے اور چودہ ہندسوں پر مشتمل ہوتا ہے۔ اگر اس سے پہلے R یا U لکھا ہو تو وہ حرف شامل نہ کریں۔ دس ہندسوں والا کنزیومر آئی ڈی اس سے مختلف ہے۔ نمبر کے بعد دکھائی دینے والا سیکیورٹی کوڈ احتیاط سے درج کریں؛ اگر واضح نہ ہو تو نیا کوڈ حاصل کر لیں۔",
      "بل میں سلیب کے مطابق چارجز، فیول پرائس ایڈجسٹمنٹ اور پچھلے بقایا جات شامل ہو سکتے ہیں۔ آخری تاریخ گزرنے پر دس فیصد تاخیری سرچارج لگتا ہے، اس لیے بل وقت پر ادا کریں اور اسے پی ڈی ایف میں محفوظ کر کے رسید کے ساتھ رکھیں۔",
      "شکایت کے لیے ٹیسکو کے نمبر 091-9217065 پر رابطہ کریں یا چوبیس گھنٹے مفت ہیلپ لائن 118 پر کال کریں۔ ایس ایم ایس سروس 8118 سے بل کے الرٹ حاصل کریں اور اپنا حوالہ نمبر موبائل میں محفوظ رکھیں تاکہ اگلے مہینے بل چیک کرنا آسان ہو۔"
    ],
    "faqs": [
      {
        "q": "How can I check my TESCO duplicate bill without the paper copy?",
        "a": "Use the 14-digit reference number from the top-left of any earlier TESCO bill, omitting the R or U letter if one is printed, then enter the security code shown. The current bill opens immediately, and the same facility is available through bill.pitc.com.pk."
      },
      {
        "q": "Which areas does TESCO supply electricity to?",
        "a": "TESCO, the Tribal Areas Electric Supply Company, serves the merged tribal districts including Khyber, Bajaur, Kurram, Mohmand and Waziristan. If your earlier bills carry the TESCO name, fetch your duplicate under TESCO even if you now pay the family's bill from another city."
      },
      {
        "q": "What is the difference between the reference number and consumer ID?",
        "a": "The reference number has 14 digits, sits at the top-left of the bill, and is what the online duplicate check needs. The consumer ID has 10 digits and identifies the consumer in company records. Entering the consumer ID in the bill check is a common cause of failed searches."
      },
      {
        "q": "Why is there a 10% charge added to my TESCO bill?",
        "a": "That is the late payment surcharge, added when a bill is paid after its due date, calculated at 10% of the unpaid amount. Checking the duplicate bill as soon as it is issued and paying within the due date avoids this extra charge entirely."
      },
      {
        "q": "How do I register a complaint about my TESCO bill?",
        "a": "Call TESCO on 091-9217065, dial the toll-free 118 helpline which works 24/7, or submit the complaint at ccms.pitc.com.pk. Quote your 14-digit reference number and billing month, and keep the complaint number you are given for follow-up."
      },
      {
        "q": "Can I get TESCO bill alerts by SMS?",
        "a": "Yes, the SMS service on 8118 provides bill alerts so you know when a new bill is issued and when the due date is near. Combined with saving your 14-digit reference number in your phone, it removes the need to wait for the paper bill."
      }
    ]
  }
};
