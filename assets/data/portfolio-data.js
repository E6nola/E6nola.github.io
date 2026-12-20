window.PORTFOLIO_DATA = {
  "profile": {
    "fullName": "Muhammad Sultan Hafidz Herawan",
    "displayName": "Sultan Herawan",
    "program": "S1 Sistem Informasi",
    "faculty": "Fakultas Teknologi Cerdas (FTC)",
    "university": "Universitas Dian Nuswantoro (UDINUS)",
    "city": "Semarang, Central Java, Indonesia",
    "email": "sultan.hafidz@gmail.com",
    "campusEmail": "112202407163@mhs.dinus.ac.id",
    "github": "https://github.com/E6nola",
    "linkedin": "https://www.linkedin.com/in/muhammad-sultan-hafidz-herawan/",
    "cv": {
      "en": "assets/cv/CV_Sultan_Herawan_EN_classic.pdf",
      "id": "assets/cv/CV_Sultan_Herawan_ID_classic.pdf",
      "photo": "assets/cv/CV_Sultan_Herawan_Formal_Foto.pdf"
    }
  },
  "flagships": [
    {
      "slug": "erp-mrp",
      "index": "01",
      "monogram": "{ERP}",
      "domain": "ERP / MRP",
      "title": {
        "en": "Custom Order ERP & MRP Simulator",
        "id": "Simulator ERP Pemesanan & MRP ke Buku Besar"
      },
      "shortDesc": {
        "en": "Custom manufacturing teams lose margin when sales orders, Bill of Materials stock checks, and accounting journals live in separate files. This simulator connects all five stages into one deterministic browser engine.",
        "id": "Operasional produksi kustom sering bocor saat pesanan, pengecekan stok Bill of Materials, dan jurnal akuntansi terpisah di berkas berbeda. Simulator ini menyatukan kelima tahap tersebut dalam satu mesin deterministik di browser."
      },
      "sideNarrative": {
        "en": "Multi-level Bill of Materials explosion resolves L0 finished goods down to L1 subassemblies and L2 raw materials against live warehouse buffers, flagging shortages before production starts and posting balanced Debit = Credit ledger entries once settled.",
        "id": "Eksplosi Bill of Materials bertingkat memecah produk jadi L0 ke subrakitan L1 dan bahan baku L2 terhadap stok gudang langsung. Kekurangan bahan ditandai sebelum produksi berjalan, lalu jurnal Debit = Kredit diposting seimbang saat pesanan selesai."
      },
      "disciplines": [
        "erp & mrp",
        "bom explosion",
        "general ledger",
        "csv export"
      ],
      "heroImg": "assets/media/erp-mrp-hero.webp",
      "detailImg": "assets/media/erp-mrp-detail.webp",
      "heroCaption": "Live Order-to-GL Workspace & Multi-Level BoM Explosion",
      "detailCaption": "Warehouse Material Stock Buffers & Automated Journal Preview",
      "demo": "https://e6nola.github.io/erp-mrp-order-simulator/",
      "repo": "https://github.com/E6nola/erp-mrp-order-simulator",
      "metrics": [
        {
          "value": "5 Stages",
          "label": {
            "en": "Order, BoM Check, Production, QC, and GL Posted",
            "id": "Pesanan, Cek BoM, Produksi, QC, hingga Posting Buku Besar"
          }
        },
        {
          "value": "L0 to L2",
          "label": {
            "en": "Multi-level Gross-to-Net material explosion",
            "id": "Eksplosi kebutuhan material bertingkat Gross-to-Net"
          }
        },
        {
          "value": "DR = CR",
          "label": {
            "en": "Balanced double-entry ledger check on every settlement",
            "id": "Validasi keseimbangan Debit = Kredit di tiap transaksi"
          }
        }
      ],
      "deepDive": {
        "role": {
          "en": "System Design & Frontend Engineering",
          "id": "Perancangan Sistem & Rekayasa Frontend"
        },
        "stack": "Vanilla JavaScript, HTML5, CSS3, LocalStorage, CSV Export",
        "problem": {
          "en": "Small custom-order operations routinely accept orders without verifying component-level stock, then manually re-type COGS and revenue entries into accounting sheets days later. That delay hides shortages and introduces posting errors.",
          "id": "Usaha produksi berbasis pesanan kerap menerima order tanpa memeriksa ketersediaan komponen terkecil, lalu mencatat ulang HPP dan pendapatan secara manual beberapa hari kemudian. Jeda tersebut menyembunyikan kekurangan bahan dan memicu salah catat."
        },
        "architecture": {
          "en": "The application models finished goods, subassemblies, and raw materials in a normalized client-side state store. Creating a sales order triggers recursive BoM explosion, computes net shortfall against current warehouse quantities, gates state transitions through Production and QC, and emits immutable General Ledger entries exportable to CSV.",
          "id": "Aplikasi memodelkan produk jadi, subrakitan, dan bahan baku dalam state terstruktur di sisi klien. Pembuatan pesanan langsung memicu eksplosi BoM rekursif, menghitung kekurangan bersih terhadap stok gudang, menjaga transisi status hingga QC, lalu menghasilkan entri Buku Besar yang bisa diekspor ke CSV."
        },
        "highlights": {
          "en": [
            "Recursive multi-level BoM explosion comparing gross requirements against on-hand warehouse stock.",
            "One-click procurement replenishment to unblock stalled orders at the BoM Check gate.",
            "Automated double-entry General Ledger validation enforcing equal Debit and Credit totals.",
            "Persistent browser storage with instant CSV ledger export and zero external backend dependency."
          ],
          "id": [
            "Eksplosi BoM bertingkat yang membandingkan kebutuhan kotor langsung dengan stok gudang tersedia.",
            "Tombol pengadaan bahan baku cepat untuk membuka hambatan pesanan di tahap pemeriksaan BoM.",
            "Validasi jurnal berpasangan otomatis yang memastikan total Debit dan Kredit selalu seimbang.",
            "Penyimpanan lokal persisten dengan ekspor CSV Buku Besar instan tanpa ketergantungan server."
          ]
        }
      }
    },
    {
      "slug": "itsm-desk",
      "index": "02",
      "monogram": "{ITSM}",
      "domain": "ITIL v4",
      "title": {
        "en": "DeskPulse ITIL v4 Service Desk & SLA Portal",
        "id": "Portal IT Service Desk ITIL v4, SLA & Perubahan"
      },
      "shortDesc": {
        "en": "IT support queues fall apart when P1 outages sit beside routine access requests without clear SLA clocks or change risk scoring. DeskPulse organizes incident triage, SLA compliance, and Change Advisory Board review in one clean operations board.",
        "id": "Antrean dukungan TI cepat kacau saat insiden kritis P1 bercampur dengan permintaan rutin tanpa batas SLA dan skor risiko perubahan. DeskPulse menyatukan triase insiden, kepatuhan SLA, dan tinjauan Change Advisory Board dalam satu papan operasional."
      },
      "sideNarrative": {
        "en": "Built around ITIL v4 practices: P1 to P4 priority queues with distinct response and resolution thresholds, real-time SLA health indicators, a structured Change Board risk matrix, and CSV reporting for operations review.",
        "id": "Dirancang mengikuti praktik ITIL v4: antrean prioritas P1 sampai P4 dengan target respons dan penyelesaian terpisah, indikator kesehatan SLA langsung, matriks risiko Change Board, serta ekspor CSV untuk evaluasi layanan."
      },
      "disciplines": [
        "itil v4",
        "sla monitoring",
        "change governance",
        "svg analytics"
      ],
      "heroImg": "assets/media/itsm-desk-hero.webp",
      "detailImg": "assets/media/itsm-desk-detail.webp",
      "heroCaption": "DeskPulse Operations Overview & P1-P4 SLA Compliance Breakdown",
      "detailCaption": "Active Incident Queue, Lifecycle Controls & CAB Governance",
      "demo": "https://e6nola.github.io/it-service-desk-itsm-board/",
      "repo": "https://github.com/E6nola/it-service-desk-itsm-board",
      "metrics": [
        {
          "value": "P1 to P4",
          "label": {
            "en": "Tiered response (15m to 4h) and resolution windows",
            "id": "Target respons (15 menit hingga 4 jam) dan penyelesaian bertingkat"
          }
        },
        {
          "value": "3 Modules",
          "label": {
            "en": "Incidents, Change Board (CAB), and Problem Records",
            "id": "Insiden, Change Board (CAB), dan Catatan Masalah"
          }
        },
        {
          "value": "Live SVG",
          "label": {
            "en": "Zero-library SLA ring and priority burn bars",
            "id": "Grafik kepatuhan SLA SVG murni tanpa pustaka berat"
          }
        }
      ],
      "deepDive": {
        "role": {
          "en": "ITSM Workflow Architecture & UI Engineering",
          "id": "Arsitektur Alur ITSM & Rekayasa UI"
        },
        "stack": "Vanilla JavaScript, Semantic HTML, CSS Grid, Inline SVG, LocalStorage",
        "problem": {
          "en": "Operations teams need immediate clarity on which incidents are close to breaching SLA and which infrastructure changes carry high blast radius. Standard ticket lists bury urgency beneath uniform rows.",
          "id": "Tim operasional perlu melihat seketika tiket mana yang hampir melanggar SLA dan perubahan infrastruktur mana yang berisiko tinggi. Daftar tiket biasa menyembunyikan urgensi di balik baris yang seragam."
        },
        "architecture": {
          "en": "Separates operational telemetry at the top (SLA compliance ring, critical queue count, median MTTR) from the actionable incident table and CAB workflow below. Priority filters, search, ticket logging, and state progression update metrics synchronously.",
          "id": "Memisahkan telemetri operasional di bagian atas (tingkat kepatuhan SLA, antrean kritis, median MTTR) dari tabel tiket aktif dan alur CAB di bawahnya. Filter prioritas, pencarian, input tiket, dan pembaruan status langsung menghitung ulang metrik."
        },
        "highlights": {
          "en": [
            "Priority-specific SLA clocks (P1 15m/4h through P4 4h/72h) with Within SLA, At Risk, and Breached states.",
            "Dedicated Change Advisory Board queue scoring deployment risk before approval.",
            "Operations timeline logging triage, escalation, and resolution transitions.",
            "Instant client-side CSV export and clean zero-dependency SVG charts."
          ],
          "id": [
            "Batas waktu SLA per prioritas (P1 15m/4j hingga P4 4j/72j) dengan status aman, berisiko, dan terlewat.",
            "Antrean Change Advisory Board khusus untuk menilai risiko sebelum perubahan disetujui.",
            "Linimasa operasional yang merekam setiap perpindahan status triase hingga selesai.",
            "Ekspor CSV langsung dari browser dengan visualisasi grafik SVG ringan tanpa library eksternal."
          ]
        }
      }
    },
    {
      "slug": "accounting-ledger",
      "index": "03",
      "monogram": "{GL}",
      "domain": "Accounting IS",
      "title": {
        "en": "Double-Entry General Ledger & Financial Statements",
        "id": "Sistem Informasi Akuntansi: Jurnal, Buku Besar & Neraca"
      },
      "shortDesc": {
        "en": "Financial statements break the moment a journal entry goes unbalanced or an account code lands in the wrong class. This Accounting Information System enforces COA 1xxx-5xxx double-entry rules and derives every report straight from posted journals.",
        "id": "Laporan keuangan langsung meleset begitu satu jurnal tidak seimbang atau kode akun salah klasifikasi. Sistem Informasi Akuntansi ini menegakkan aturan Debit = Kredit pada Bagan Akun 1xxx-5xxx dan menurunkan semua laporan langsung dari jurnal."
      },
      "sideNarrative": {
        "en": "Posting a transaction validates Debit equals Credit before updating General Ledger T-accounts, Trial Balance, Income Statement, and Balance Sheet automatically, with printable report views and CSV export.",
        "id": "Setiap transaksi diperiksa keseimbangan Debit dan Kreditnya sebelum otomatis memperbarui Buku Besar, Neraca Saldo, Laba Rugi, dan Posisi Keuangan, lengkap dengan format siap cetak dan ekspor CSV."
      },
      "disciplines": [
        "double-entry",
        "coa 1xxx-5xxx",
        "balance sheet",
        "print & csv"
      ],
      "heroImg": "assets/media/accounting-ledger-hero.webp",
      "detailImg": "assets/media/accounting-ledger-detail.webp",
      "heroCaption": "Journal Input, Accounting Equation Check & Revenue-Expense Ratio",
      "detailCaption": "Automated Ledger Posting, Trial Balance & Financial Statements",
      "demo": "https://e6nola.github.io/accounting-ledger-neraca-si/",
      "repo": "https://github.com/E6nola/accounting-ledger-neraca-si",
      "metrics": [
        {
          "value": "4 Reports",
          "label": {
            "en": "General Journal, Ledger, Trial Balance, and Balance Sheet",
            "id": "Jurnal Umum, Buku Besar, Neraca Saldo, dan Neraca"
          }
        },
        {
          "value": "COA 1-5",
          "label": {
            "en": "Structured Asset, Liability, Equity, Revenue, Expense accounts",
            "id": "Klasifikasi baku Aset, Kewajiban, Ekuitas, Pendapatan, Beban"
          }
        },
        {
          "value": "A = L + E",
          "label": {
            "en": "Continuous accounting equation verification on every post",
            "id": "Verifikasi persamaan dasar akuntansi terus-menerus di tiap entri"
          }
        }
      ],
      "deepDive": {
        "role": {
          "en": "Accounting Logic & Interface Design",
          "id": "Logika Akuntansi & Desain Antarmuka"
        },
        "stack": "Vanilla JavaScript, Chart of Accounts Engine, Print CSS, CSV Export",
        "problem": {
          "en": "Manual bookkeeping spreadsheets duplicate figures across Journal, Ledger, and Balance Sheet tabs, making formula drift and silent imbalances easy to miss.",
          "id": "Pembukuan spreadsheet manual sering menyalin angka berulang di tab Jurnal, Buku Besar, dan Neraca sehingga kesalahan rumus dan ketimpangan saldo mudah terlewat."
        },
        "architecture": {
          "en": "Uses the General Journal as a single source of truth. Every summary figure, net profit margin, T-account balance, and Balance Sheet check is computed purely from posted journal entries mapped to structured COA prefixes.",
          "id": "Menjadikan Jurnal Umum sebagai satu-satunya sumber kebenaran. Seluruh ringkasan angka, margin laba bersih, saldo Buku Besar, dan pengecekan Neraca dihitung murni dari entri jurnal yang terpetakan ke kode COA."
        },
        "highlights": {
          "en": [
            "Strict Debit = Credit posting rule blocking invalid entries at input time.",
            "Real-time accounting equation check (Assets = Liabilities + Equity & Net Income).",
            "Dedicated tabs for Journal, General Ledger, Income Statement / Balance Sheet, and COA reference.",
            "Print-formatted financial statements and CSV export for external spreadsheet audit."
          ],
          "id": [
            "Aturan ketat Debit = Kredit yang menolak entri tidak valid sejak tahap input.",
            "Pengecekan persamaan akuntansi langsung (Aset = Kewajiban + Ekuitas & Laba).",
            "Tab terpisah untuk Jurnal Umum, Buku Besar, Neraca & Laba Rugi, serta referensi COA.",
            "Format cetak laporan keuangan rapi dan ekspor CSV untuk pemeriksaan lanjutan."
          ]
        }
      }
    },
    {
      "slug": "sql-sandbox",
      "index": "04",
      "monogram": "{SQL}",
      "domain": "Database",
      "title": {
        "en": "SQL Query Sandbox & 1NF-3NF Workbench",
        "id": "Sandbox Kueri SQL & Normalisasi 1NF-3NF"
      },
      "shortDesc": {
        "en": "Learning relational modeling from static slides hides how JOINs behave and why unnormalized tables break on update. This browser workbench runs deterministic SQL queries alongside interactive Unnormalized-to-3NF decomposition.",
        "id": "Mempelajari pemodelan basis data hanya dari slide statis sering menyembunyikan cara kerja JOIN dan anomali tabel belum ternormalisasi. Workbench browser ini menjalankan kueri SQL deterministik sekaligus simulasi dekomposisi hingga 3NF."
      },
      "sideNarrative": {
        "en": "Executes SELECT, INNER JOIN, WHERE, GROUP BY, ORDER BY, and LIMIT queries directly in the browser over an academic relational schema, measures execution time, visualizes aggregates, and walks step-by-step from 0NF to verified 3NF.",
        "id": "Menjalankan SELECT, INNER JOIN, WHERE, GROUP BY, ORDER BY, dan LIMIT langsung di browser pada skema relasional akademik. Waktu eksekusi terukur, agregasi tampil sebagai grafik, dan dekomposisi 0NF ke 3NF bisa diikuti bertahap."
      },
      "disciplines": [
        "sql parser",
        "1nf to 3nf",
        "erd explorer",
        "csv export"
      ],
      "heroImg": "assets/media/sql-sandbox-hero.webp",
      "detailImg": "assets/media/sql-sandbox-detail.webp",
      "heroCaption": "Interactive SQL Console, Schema Explorer & Live Execution Grid",
      "detailCaption": "Query Results, Aggregation Charts & Step-by-Step Normalization",
      "demo": "https://e6nola.github.io/sql-query-sandbox-si/",
      "repo": "https://github.com/E6nola/sql-query-sandbox-si",
      "metrics": [
        {
          "value": "3 Tables",
          "label": {
            "en": "36 structured academic records across FK-linked relations",
            "id": "36 baris data akademik terhubung lewat Foreign Key"
          }
        },
        {
          "value": "0NF to 3NF",
          "label": {
            "en": "Interactive anomaly elimination and schema decomposition",
            "id": "Eliminasi anomali insert/update/delete dan dekomposisi skema"
          }
        },
        {
          "value": "< 5 ms",
          "label": {
            "en": "Client-side deterministic query execution with CSV export",
            "id": "Eksekusi kueri deterministik sisi klien dengan ekspor CSV"
          }
        }
      ],
      "deepDive": {
        "role": {
          "en": "Query Engine & Educational UX Engineering",
          "id": "Mesin Kueri & Rekayasa UX Basis Data"
        },
        "stack": "Vanilla JavaScript SQL Engine, Schema Inspector, Inline SVG, CSV Export",
        "problem": {
          "en": "Students and junior analysts often struggle to bridge abstract normalization theory (functional dependencies, transitive anomalies) with practical multi-table SQL queries.",
          "id": "Mahasiswa dan analis pemula sering kesulitan menjembatani teori normalisasi (ketergantungan fungsional dan anomali transitif) dengan praktik penulisan kueri SQL lintas tabel."
        },
        "architecture": {
          "en": "Combines a lightweight client-side SQL evaluator, clickable schema explorer that inserts columns into the editor, preset analytical queries, and dedicated 1NF-3NF and ERD inspection views without requiring database server setup.",
          "id": "Menggabungkan evaluator SQL ringan di browser, penjelajah skema interaktif yang menyisipkan kolom ke editor, preset kueri analitis, serta tampilan khusus normalisasi 1NF-3NF dan ERD tanpa instalasi server basis data."
        },
        "highlights": {
          "en": [
            "Supports 3-table INNER JOINs, GROUP BY aggregates, WHERE filters, LIKE, ORDER BY, and LIMIT.",
            "Click-to-insert Schema Explorer listing Primary Keys, data types, and row counts.",
            "Visual walkthrough demonstrating how 3NF removes insert, update, and delete anomalies.",
            "Keyboard execution shortcut (Ctrl+Enter), query formatter, chart view, and CSV download."
          ],
          "id": [
            "Mendukung INNER JOIN 3 tabel, agregasi GROUP BY, filter WHERE, LIKE, ORDER BY, dan LIMIT.",
            "Schema Explorer interaktif lengkap dengan penanda Primary Key, tipe data, dan jumlah baris.",
            "Simulasi visual yang memperlihatkan cara 3NF menghapus anomali insert, update, dan delete.",
            "Pintasan eksekusi Ctrl+Enter, perapi kueri, tampilan grafik agregasi, dan unduhan CSV."
          ]
        }
      }
    },
    {
      "slug": "iso27001-audit",
      "index": "05",
      "monogram": "{ISO}",
      "domain": "Security Audit",
      "title": {
        "en": "ISO/IEC 27001:2022 Annex A Audit & Risk Hub",
        "id": "Hub Audit ISO/IEC 27001:2022 & Register Risiko"
      },
      "shortDesc": {
        "en": "Information security audits turn into check-the-box spreadsheets when Annex A controls are detached from active threats. This hub ties Organizational, People, Physical, and Technological readiness directly to a clickable 5x5 Likelihood-by-Impact risk matrix.",
        "id": "Audit keamanan informasi sering berhenti jadi daftar centang statis ketika kontrol Annex A terpisah dari daftar ancaman aktif. Hub ini menghubungkan kesiapan kontrol Organisasi, SDM, Fisik, dan Teknologi langsung dengan peta risiko 5x5 interaktif."
      },
      "sideNarrative": {
        "en": "Tracks Statement of Applicability (SoA) compliance across Annex A.5 through A.8, lets auditors click any coordinate on the 5x5 heatmap to filter matching risks, add new mitigation controls, and print an executive summary.",
        "id": "Memantau kepatuhan Statement of Applicability (SoA) di Annex A.5 hingga A.8, memfilter risiko lewat klik koordinat pada peta panas 5x5, menambah rencana mitigasi baru, serta mencetak ringkasan eksekutif."
      },
      "disciplines": [
        "iso 27001:2022",
        "annex a soa",
        "5x5 heatmap",
        "audit export"
      ],
      "heroImg": "assets/media/iso27001-audit-hero.webp",
      "detailImg": "assets/media/iso27001-audit-detail.webp",
      "heroCaption": "ISMS SoA Readiness Dashboard & Interactive 5x5 Risk Heatmap",
      "detailCaption": "Annex A Control Evidence Tracker & Mitigation Register",
      "demo": "https://e6nola.github.io/iso27001-audit-checklist-hub/",
      "repo": "https://github.com/E6nola/iso27001-audit-checklist-hub",
      "metrics": [
        {
          "value": "4 Clauses",
          "label": {
            "en": "Annex A.5 Organizational, A.6 People, A.7 Physical, A.8 Tech",
            "id": "Annex A.5 Organisasi, A.6 SDM, A.7 Fisik, A.8 Teknologi"
          }
        },
        {
          "value": "5x5 Matrix",
          "label": {
            "en": "Clickable Likelihood x Impact severity coordinate filter",
            "id": "Filter koordinat Kemungkinan x Dampak yang dapat diklik"
          }
        },
        {
          "value": "Print & CSV",
          "label": {
            "en": "Executive audit summary and register export ready",
            "id": "Ringkasan audit eksekutif siap cetak dan ekspor CSV"
          }
        }
      ],
      "deepDive": {
        "role": {
          "en": "IT Governance Modeling & Frontend Build",
          "id": "Pemodelan Tata Kelola TI & Pengembangan Frontend"
        },
        "stack": "Vanilla JavaScript, ISO/IEC 27001:2022 Annex A Structure, Print CSS, CSV",
        "problem": {
          "en": "Audit findings and risk registers are usually stored in disconnected sheets, making it slow to see which Annex A domain lags behind or which high-severity risks remain unmitigated.",
          "id": "Temuan audit dan register risiko biasanya terpisah di dokumen berbeda sehingga tim lambat melihat domain Annex A mana yang tertinggal atau risiko kritis mana yang belum dimitigasi."
        },
        "architecture": {
          "en": "Models 20 representative Annex A controls alongside an interactive Risk Register linked by control code. Updating control status recalculates domain and overall SoA percentages in real time, while matrix clicks cross-filter the register.",
          "id": "Memodelkan 20 kontrol representatif Annex A berdampingan dengan Register Risiko yang terhubung melalui kode kontrol. Perubahan status kontrol langsung menghitung ulang persentase kepatuhan SoA, sementara klik matriks memfilter daftar risiko."
        },
        "highlights": {
          "en": [
            "Domain readiness bars across Organizational (A.5), People (A.6), Physical (A.7), and Technological (A.8).",
            "Interactive 5x5 Likelihood-by-Impact matrix filtering risks by exact severity coordinate.",
            "Inline risk logging tied directly to Annex A control identifiers and compensating controls.",
            "One-click Print Executive Summary layout and CSV register export."
          ],
          "id": [
            "Indikator kesiapan per domain: Organisasi (A.5), SDM (A.6), Fisik (A.7), dan Teknologi (A.8).",
            "Matriks 5x5 interaktif untuk menyaring risiko berdasarkan koordinat tingkat keparahan.",
            "Input risiko langsung yang terhubung ke kode kontrol Annex A dan langkah mitigasi.",
            "Tata letak cetak Ringkasan Eksekutif sekali klik serta ekspor CSV register risiko."
          ]
        }
      }
    }
  ],
  "trackIndex": [
    {
      "slug": "erp-mrp",
      "name": "Custom Order ERP & MRP Simulator",
      "domain": "ERP / BoM / GL",
      "monogram": "{ERP}",
      "href": "case-study/?slug=erp-mrp"
    },
    {
      "slug": "itsm-desk",
      "name": "DeskPulse ITIL v4 Service Desk",
      "domain": "ITSM / SLA / CAB",
      "monogram": "{ITSM}",
      "href": "case-study/?slug=itsm-desk"
    },
    {
      "slug": "accounting-ledger",
      "name": "Double-Entry General Ledger & Neraca",
      "domain": "Accounting IS",
      "monogram": "{GL}",
      "href": "case-study/?slug=accounting-ledger"
    },
    {
      "slug": "sql-sandbox",
      "name": "SQL Query Sandbox & 1NF-3NF",
      "domain": "Relational DB",
      "monogram": "{SQL}",
      "href": "case-study/?slug=sql-sandbox"
    },
    {
      "slug": "iso27001-audit",
      "name": "ISO/IEC 27001:2022 Audit Hub",
      "domain": "ISMS / Risk 5x5",
      "monogram": "{ISO}",
      "href": "case-study/?slug=iso27001-audit"
    },
    {
      "slug": "rfm-studio",
      "name": "RFM Customer Segmentation Studio",
      "domain": "Data Analytics",
      "monogram": "{RFM}",
      "href": "https://e6nola.github.io/rfm-customer-segmentation-studio/"
    }
  ],
  "gallery": [
    {
      "slug": "erp-mrp",
      "cat": "systems",
      "title": {
        "en": "Custom Order ERP & MRP Simulator",
        "id": "Simulator ERP & MRP Pemesanan"
      },
      "desc": {
        "en": "Multi-level BoM explosion, stock buffers, and double-entry GL settlement.",
        "id": "Eksplosi BoM bertingkat, stok gudang, dan posting Buku Besar otomatis."
      },
      "img": "assets/media/erp-mrp-hero.webp",
      "demo": "https://e6nola.github.io/erp-mrp-order-simulator/",
      "repo": "https://github.com/E6nola/erp-mrp-order-simulator",
      "caseStudy": "case-study/?slug=erp-mrp"
    },
    {
      "slug": "itsm-desk",
      "cat": "systems",
      "title": {
        "en": "DeskPulse ITIL v4 Service Desk",
        "id": "Portal ITIL v4 Service Desk"
      },
      "desc": {
        "en": "P1-P4 incident triage, live SLA compliance tracking, and CAB governance.",
        "id": "Triase insiden P1-P4, pemantau SLA langsung, dan tinjauan CAB."
      },
      "img": "assets/media/itsm-desk-hero.webp",
      "demo": "https://e6nola.github.io/it-service-desk-itsm-board/",
      "repo": "https://github.com/E6nola/it-service-desk-itsm-board",
      "caseStudy": "case-study/?slug=itsm-desk"
    },
    {
      "slug": "accounting-ledger",
      "cat": "systems",
      "title": {
        "en": "Double-Entry Accounting & Balance Sheet",
        "id": "SIA Jurnal Berpasangan & Neraca"
      },
      "desc": {
        "en": "Debit = Credit enforcement across Journal, Ledger, Trial Balance, and Neraca.",
        "id": "Validasi Debit = Kredit untuk Jurnal, Buku Besar, Neraca Saldo, dan Neraca."
      },
      "img": "assets/media/accounting-ledger-hero.webp",
      "demo": "https://e6nola.github.io/accounting-ledger-neraca-si/",
      "repo": "https://github.com/E6nola/accounting-ledger-neraca-si",
      "caseStudy": "case-study/?slug=accounting-ledger"
    },
    {
      "slug": "sql-sandbox",
      "cat": "data",
      "title": {
        "en": "SQL Query Sandbox & 1NF-3NF Workbench",
        "id": "Sandbox SQL & Normalisasi 1NF-3NF"
      },
      "desc": {
        "en": "Browser relational SQL console with JOINs, aggregates, and 3NF walkthrough.",
        "id": "Konsol SQL relasional di browser lengkap dengan JOIN, agregasi, dan 3NF."
      },
      "img": "assets/media/sql-sandbox-hero.webp",
      "demo": "https://e6nola.github.io/sql-query-sandbox-si/",
      "repo": "https://github.com/E6nola/sql-query-sandbox-si",
      "caseStudy": "case-study/?slug=sql-sandbox"
    },
    {
      "slug": "iso27001-audit",
      "cat": "systems",
      "title": {
        "en": "ISO/IEC 27001:2022 Annex A Audit Hub",
        "id": "Hub Audit ISO 27001:2022 Annex A"
      },
      "desc": {
        "en": "Statement of Applicability readiness dashboard paired with a 5x5 risk matrix.",
        "id": "Dashboard kepatuhan SoA Annex A terhubung dengan matriks risiko 5x5."
      },
      "img": "assets/media/iso27001-audit-hero.webp",
      "demo": "https://e6nola.github.io/iso27001-audit-checklist-hub/",
      "repo": "https://github.com/E6nola/iso27001-audit-checklist-hub",
      "caseStudy": "case-study/?slug=iso27001-audit"
    },
    {
      "slug": "rfm-studio",
      "cat": "data",
      "title": {
        "en": "RFM Customer Segmentation & K-Means Studio",
        "id": "Studio Segmentasi Pelanggan RFM & K-Means"
      },
      "desc": {
        "en": "Cohort explorer for 4,275 buyers with live weight sliders and CSV export.",
        "id": "Eksplorasi kohort 4.275 pembeli dengan bobot R/F/M dinamis dan ekspor CSV."
      },
      "img": "assets/media/rfm-studio-hero.webp",
      "demo": "https://e6nola.github.io/rfm-customer-segmentation-studio/",
      "repo": "https://github.com/E6nola/rfm-customer-segmentation-studio",
      "caseStudy": ""
    },
    {
      "slug": "umkm-pos",
      "cat": "web",
      "title": {
        "en": "UMKM Point-of-Sale & FIFO Inventory Hub",
        "id": "Kasir POS UMKM & Valuasi Stok FIFO"
      },
      "desc": {
        "en": "Retail cashier flow with Cash/QRIS checkout, receipts, and FIFO stock ledger.",
        "id": "Alur kasir ritel Tunai/QRIS, cetak struk, dan buku mutasi stok FIFO."
      },
      "img": "assets/media/umkm-pos-hero.webp",
      "demo": "https://e6nola.github.io/umkm-pos-inventory-hub/",
      "repo": "https://github.com/E6nola/umkm-pos-inventory-hub",
      "caseStudy": ""
    },
    {
      "slug": "kursrupiah",
      "cat": "web",
      "title": {
        "en": "Executive IDR FX & Treasury Monitor",
        "id": "Monitor Kurs Rupiah & Treasury"
      },
      "desc": {
        "en": "Multi-currency IDR monitor with 30-day SVG trend chart and spread calculator.",
        "id": "Monitor nilai tukar Rupiah dengan grafik tren 30 hari SVG dan kalkulator spread."
      },
      "img": "assets/media/kursrupiah-hero.webp",
      "demo": "https://e6nola.github.io/kursrupiah-live/",
      "repo": "https://github.com/E6nola/kursrupiah-live",
      "caseStudy": ""
    },
    {
      "slug": "qa-matrix",
      "cat": "systems",
      "title": {
        "en": "Black-Box EP/BVA & McCabe QA Workbench",
        "id": "Workbench QA Black-Box & Kompleksitas McCabe"
      },
      "desc": {
        "en": "Equivalence Partitioning, Boundary Value Analysis, and cyclomatic complexity tool.",
        "id": "Pengujian Equivalence Partitioning, BVA, dan perhitungan kompleksitas siklomatik."
      },
      "img": "assets/media/qa-matrix-hero.webp",
      "demo": "https://e6nola.github.io/qa-test-matrix-workbench/",
      "repo": "https://github.com/E6nola/qa-test-matrix-workbench",
      "caseStudy": ""
    },
    {
      "slug": "fishbone-kpi",
      "cat": "systems",
      "title": {
        "en": "As-Is vs To-Be & Ishikawa Fishbone Studio",
        "id": "Studio Proses As-Is/To-Be & Fishbone 6M"
      },
      "desc": {
        "en": "Process bottleneck comparison paired with an interactive 6M root-cause diagram.",
        "id": "Perbandingan hambatan proses bisnis lengkap dengan diagram sebab-akibat 6M."
      },
      "img": "assets/media/fishbone-kpi-hero.webp",
      "demo": "https://e6nola.github.io/process-kpi-fishbone-mapper/",
      "repo": "https://github.com/E6nola/process-kpi-fishbone-mapper",
      "caseStudy": ""
    }
  ],
  "milestones": [
    {
      "kicker": {
        "en": "ACADEMIC STANDING",
        "id": "REKAM AKADEMIK"
      },
      "quote": {
        "en": "Maintaining a 3.52 / 4.00 GPA across 85 completed credits in S1 Information Systems at Faculty of Intelligent Technology (FTC), UDINUS Semarang, with core coursework across ERP, Accounting IS, Relational Databases, IT Audit, and Software QA.",
        "id": "Menjaga IPK 3,52 / 4,00 dari 85 SKS lulus di S1 Sistem Informasi Fakultas Teknologi Cerdas (FTC) UDINUS Semarang, berfokus pada ERP, SIA, Basis Data Relasional, Audit TI, dan Pengujian Perangkat Lunak."
      },
      "source": "Universitas Dian Nuswantoro (UDINUS)",
      "sub": {
        "en": "S1 Sistem Informasi · FTC · Semarang",
        "id": "S1 Sistem Informasi · FTC · Semarang"
      }
    },
    {
      "kicker": {
        "en": "VERIFIED CREDENTIALS",
        "id": "SERTIFIKASI TERVERIFIKASI"
      },
      "quote": {
        "en": "Completed 64 verified Coursera certificates spanning 8 full specializations from IBM, Google, University of Illinois Urbana-Champaign, Infosec Institute, Packt, and SkillUp across BI, Data Science, Data Mining, CISA, and CISSP tracks.",
        "id": "Menyelesaikan 64 sertifikat Coursera terverifikasi dalam 8 spesialisasi penuh dari IBM, Google, UIUC, Infosec Institute, Packt, dan SkillUp pada jalur BI, Data Science, Data Mining, CISA, dan CISSP."
      },
      "source": "64 Public Coursera Credentials",
      "sub": {
        "en": "Inspect every certificate link in Archive",
        "id": "Seluruh tautan kredensial tersedia di Arsip"
      }
    },
    {
      "kicker": {
        "en": "SHIPPED SOFTWARE",
        "id": "PERANGKAT LUNAK TAYANG"
      },
      "quote": {
        "en": "Instead of leaving coursework in static slide decks, 22 of my 31 documented projects run live in the browser on GitHub Pages so hiring managers and engineering leads can inspect real calculations, edge cases, and code directly.",
        "id": "Alih-alih berhenti di slide teori, 22 dari 31 proyek terdokumentasi berjalan langsung di browser lewat GitHub Pages agar tim rekrutmen dan tech lead bisa menguji logika, perhitungan, serta kodenya secara langsung."
      },
      "source": "GitHub · github.com/E6nola",
      "sub": {
        "en": "31 documented projects · 22 live demos",
        "id": "31 proyek terdokumentasi · 22 demo aktif"
      }
    }
  ],
  "faqs": {
    "internship": [
      {
        "q": {
          "en": "When are you available for an internship (Kerja Praktik)?",
          "id": "Kapan jadwal ketersediaan untuk Magang / Kerja Praktik (KP)?"
        },
        "a": {
          "en": "I am preparing for my mandatory Kerja Praktik window starting February to March 2027 (Semester 6, S1 Information Systems, FTC UDINUS) and am open to longer technical internships in Semarang or remote.",
          "id": "Saya menyiapkan jadwal Kerja Praktik (KP) mulai Februari hingga Maret 2027 (Semester 6, S1 Sistem Informasi FTC UDINUS) serta terbuka untuk durasi magang teknis lebih panjang di Semarang maupun remote."
        }
      },
      {
        "q": {
          "en": "Which roles fit your background best?",
          "id": "Posisi apa yang paling cocok dengan latar belakang Anda?"
        },
        "a": {
          "en": "Information Systems Analyst, Business Intelligence / Data Analyst, Junior Software or Web Developer, IT Audit / Governance Intern, and Quality Assurance Intern. My coursework and shipped apps sit directly across data modeling, business logic, and web interfaces.",
          "id": "Information Systems Analyst, Data / Business Intelligence Analyst, Junior Web atau Software Developer, IT Audit / Tata Kelola TI, dan Quality Assurance. Proyek dan studi saya bergerak langsung di irisan pemodelan data, logika bisnis, dan antarmuka web."
        }
      },
      {
        "q": {
          "en": "Do you have updated CV files in both English and Indonesian?",
          "id": "Apakah tersedia CV terbaru dalam bahasa Inggris dan Indonesia?"
        },
        "a": {
          "en": "Yes. Both classic ATS-friendly PDF versions (English and Indonesian) plus the formal photo edition are linked directly in the Contact & CV drawer and Hero buttons.",
          "id": "Tersedia. Versi PDF klasik ramah ATS dalam bahasa Inggris dan bahasa Indonesia beserta versi formal berfoto dapat diunduh langsung dari tombol Unduh CV maupun drawer Kontak."
        }
      }
    ],
    "technical": [
      {
        "q": {
          "en": "What is your core technical stack?",
          "id": "Apa saja stack teknis utama yang biasa dipakai?"
        },
        "a": {
          "en": "Python (Pandas, data pipelines, automation), SQL (relational design, 1NF-3NF normalization, analytical queries), JavaScript / HTML / CSS (zero-bloat web apps, interactive dashboards, SVG visualizations), PHP & MySQL, Rust for lightweight desktop utilities, Git, Excel financial modeling, and BPMN / ERD.",
          "id": "Python (Pandas, pipeline data, otomasi), SQL (desain relasional, normalisasi 1NF-3NF, kueri analitis), JavaScript / HTML / CSS (aplikasi web ringan, dashboard interaktif, visualisasi SVG), PHP & MySQL, Rust untuk utilitas desktop ringan, Git, pemodelan keuangan Excel, serta BPMN dan ERD."
        }
      },
      {
        "q": {
          "en": "Why build live apps with Vanilla JS instead of heavy frameworks?",
          "id": "Kenapa banyak demo dibangun dengan Vanilla JS alih-alih framework berat?"
        },
        "a": {
          "en": "For analytical tools, ERP simulators, and static deployments, zero-framework code keeps bundle sizes tiny, removes hydration delay, and forces clean state management. When a project truly requires a framework or backend (PHP/MySQL, Kotlin, Rust), I choose the lightest tool that fits the constraints.",
          "id": "Untuk alat analitis, simulator ERP, dan situs statis, kode tanpa framework menjaga ukuran berkas sangat kecil, cepat dimuat, dan melatih pengelolaan state yang rapi. Saat proyek memang butuh backend atau stack lain (PHP/MySQL, Kotlin, Rust), saya memilih alat paling ringan yang sesuai kebutuhan."
        }
      },
      {
        "q": {
          "en": "How do you test and verify your work before shipping?",
          "id": "Bagaimana cara menguji aplikasi sebelum dianggap selesai?"
        },
        "a": {
          "en": "I check domain math first (for example Debit = Credit equality or BoM shortfall counts), run boundary and edge-case inputs, inspect desktop and mobile layouts down to 390px for overflow, verify keyboard navigation, and check zero console errors in headless browser runs.",
          "id": "Saya memeriksa ketepatan logika domain terlebih dahulu (misalnya keseimbangan Debit = Kredit atau perhitungan stok BoM), menguji kasus batas, memeriksa tampilan desktop hingga 390px agar bebas overflow, mengecek navigasi keyboard, dan memastikan nol error konsol di pengujian browser."
        }
      }
    ],
    "projects": [
      {
        "q": {
          "en": "Can I inspect the source code behind the showcased demos?",
          "id": "Apakah kode sumber dari semua demo yang tampil bisa diperiksa?"
        },
        "a": {
          "en": "Every live demo linked in Case Studies, Gallery, and the 31-project Archive connects directly to its public GitHub repository at github.com/E6nola with commit history and README documentation.",
          "id": "Setiap demo aktif yang tercantum di Studi Kasus, Galeri, dan Arsip 31 proyek terhubung langsung ke repositori GitHub publik di github.com/E6nola lengkap dengan riwayat commit dan dokumentasi."
        }
      },
      {
        "q": {
          "en": "Where are the remaining 26 projects and 64 certificates?",
          "id": "Di mana sisa 26 proyek lainnya dan 64 sertifikat?"
        },
        "a": {
          "en": "Open the Archive button in the header at any time. The slide-over drawer includes instant search and category filters across all 31 documented projects and all 64 verified certificates without cluttering the main page.",
          "id": "Klik tombol Arsip di header kapan saja. Drawer samping menyediakan pencarian langsung dan filter kategori untuk seluruh 31 proyek terdokumentasi dan 64 sertifikat terverifikasi tanpa membuat halaman utama sesak."
        }
      }
    ],
    "availability": [
      {
        "q": {
          "en": "Are you based in Semarang and open to onsite work?",
          "id": "Apakah berdomisili di Semarang dan siap kerja onsite?"
        },
        "a": {
          "en": "Yes. I live and study in Semarang, Central Java (WIB / UTC+7), and am available for onsite internships in the Semarang area as well as hybrid or remote engineering teams.",
          "id": "Ya. Saya tinggal dan kuliah di Semarang, Jawa Tengah (WIB / UTC+7), siap mengikuti magang onsite di area Semarang maupun kolaborasi hybrid dan remote."
        }
      },
      {
        "q": {
          "en": "What is the fastest way to reach you?",
          "id": "Cara tercepat untuk menghubungi Anda lewat mana?"
        },
        "a": {
          "en": "Email sultan.hafidz@gmail.com or connect on LinkedIn (linkedin.com/in/muhammad-sultan-hafidz-herawan). I check both daily and reply promptly with requested documents.",
          "id": "Kirim email ke sultan.hafidz@gmail.com atau hubungi lewat LinkedIn (linkedin.com/in/muhammad-sultan-hafidz-herawan). Keduanya saya pantau harian dan saya balas segera beserta dokumen yang diperlukan."
        }
      }
    ]
  },
  "i18n": {
    "en": {
      "descriptor_top": "(Information Systems · UDINUS)",
      "descriptor_scroll": "Open for Internship 2027",
      "nav_home": "Home",
      "nav_process": "Process",
      "nav_gallery": "Gallery",
      "nav_archive": "Archive",
      "nav_about": "About",
      "nav_contact": "Get in Touch",
      "hero_cta_cv": "Download CV",
      "hero_cta_contact": "Get in Touch",
      "hero_p1": "Spreadsheets carry a growing team only so far. Once orders, stock buffers, tickets, and ledgers split across files, numbers stop matching.",
      "hero_p2_strong": "I study Information Systems at FTC UDINUS and build software that closes those gaps.",
      "hero_p2_rest": " From multi-level ERP simulators and double-entry ledgers to SQL workbenches and ISO 27001 audit trackers, every project ships live so you can inspect the logic directly.",
      "hero_h1_muted": "Most operations break where spreadsheets end.",
      "hero_h1_strong": "I build systems that hold them together.",
      "kpi_1_val": "3.52",
      "kpi_1_lbl": "GPA at FTC UDINUS (85 SKS)",
      "kpi_2_val": "31",
      "kpi_2_lbl": "Documented projects (22 live)",
      "kpi_3_val": "64",
      "kpi_3_lbl": "Verified Coursera certificates",
      "reel_badge": "LIVE SYSTEMS REEL",
      "reel_open": "Inspect",
      "dark_statement_a": "I spend my time inside real business workflows: accounting journals, BoM stock trees, ITIL service desks, relational schemas, and security risk registers.",
      "dark_statement_b": " Clean interfaces matter only when the underlying data model and math stay accurate.",
      "stat1_num": "22",
      "stat1_desc": "Interactive web applications deployed live on GitHub Pages with public source code.",
      "stat2_num": "8",
      "stat2_desc": "Completed Coursera specializations across IBM, Google, UIUC, Infosec, Packt, and SkillUp.",
      "index_kicker": "Selected systems and disciplines",
      "dark_close_title": "Systems built to be inspected, not just pitched.",
      "dark_close_body": "Below are five flagship web applications rebuilt and verified against real Information Systems rules. Every screen shown is captured directly from the live deployment.",
      "work_rail_intro": "Each system starts from a real operational bottleneck: stock shortfalls, SLA breaches, unbalanced journals, unnormalized tables, or scattered audit controls.",
      "btn_case_study": "Case Study",
      "btn_live_demo": "Live Demo",
      "btn_source": "GitHub",
      "work_footer_note": "Want to inspect all 31 projects, 64 verified certificates, or the full visual gallery?",
      "btn_open_archive": "Open Full Archive (31 + 64)",
      "btn_open_gallery": "View Live Gallery",
      "about_kicker": "ABOUT SULTAN HERAWAN",
      "about_stmt_strong": "Information Systems undergraduate in Semarang focused on turning operational complexity into clear, testable software.",
      "about_stmt_muted": " Bridging data analytics, business process design, and lightweight web engineering.",
      "btn_read_about": "Full Profile & Education",
      "process_kicker": "HOW I WORK",
      "process_title": "Three steps from messy workflow to working software.",
      "step1_title": "Map the real workflow before opening an editor",
      "step1_body": "Every project starts with entities, rules, and failure points: BPMN process bottlenecks, Chart of Accounts rules, SLA windows, or 1NF to 3NF dependencies. Fixing ambiguity on paper prevents tangled logic later.",
      "step1_pills": [
        "BPMN & ERD",
        "Domain rules first"
      ],
      "step2_title": "Build the data model, logic, and interface as one system",
      "step2_body": "Instead of bolting dashboards onto fragile scripts, I structure deterministic state calculations, clean schemas, and restrained UI surfaces that expose numbers without visual clutter.",
      "step2_c1_t": "The data model",
      "step2_c1_d": "Normalized schemas, foreign keys, and single-source-of-truth journals.",
      "step2_c2_t": "The business logic",
      "step2_c2_d": "Strict validation rules: Debit = Credit, BoM shortfalls, SLA clocks.",
      "step2_c3_t": "The interface",
      "step2_c3_d": "Fast, readable tables, inline SVG charts, and instant CSV/print output.",
      "step2_pills": [
        "Zero framework bloat",
        "Deterministic state"
      ],
      "step3_title": "Verify with real edge cases before handover",
      "step3_body": "Before publishing a build, I check calculations with boundary inputs, inspect desktop and 390px mobile viewports, confirm keyboard accessibility, and deploy live so teams can test it without local setup.",
      "step3_pills": [
        "Boundary testing",
        "Live GitHub Pages"
      ],
      "faq_kicker": "COMMON QUESTIONS",
      "faq_title": "What teams usually ask before an internship.",
      "faq_profile_role": "S1 Information Systems · FTC UDINUS",
      "faq_profile_loc": "Semarang, Indonesia · Open for Kerja Praktik Feb-Mar 2027 & tech internships.",
      "faq_tab_internship": "Internship",
      "faq_tab_technical": "Technical",
      "faq_tab_projects": "Projects",
      "faq_tab_availability": "Availability",
      "prefooter_avail": "Open for Internship & Kerja Praktik (2027)",
      "prefooter_title": "Looking for an Information Systems intern who ships real software?",
      "prefooter_note_strong": "Muhammad Sultan Hafidz Herawan",
      "prefooter_note_body": "S1 Sistem Informasi, Fakultas Teknologi Cerdas (FTC), Universitas Dian Nuswantoro (UDINUS). Available onsite in Semarang or remote.",
      "footer_nav": "navigation",
      "footer_profiles": "profiles",
      "footer_location": "location",
      "footer_contact": "contact",
      "footer_back_top": "Back to top",
      "footer_phil_label": "Philosophy",
      "footer_phil_body": "Good software earns trust through clarity. If a teammate can open a tool, follow the numbers, and verify every rule without reading a manual, the system is doing its job.",
      "drawer_archive_title": "Projects & Credentials Archive",
      "drawer_contact_title": "Contact & CV Downloads",
      "tab_projects": "Projects (31)",
      "tab_certs": "Certificates (64)",
      "search_projects": "Filter projects by title, stack, or domain...",
      "search_certs": "Filter certificates by title, issuer, or track...",
      "copy": "Copy",
      "copied": "Copied",
      "about_wave": [
        {
          "t": "I have designed and built",
          "s": false
        },
        {
          "t": "31 projects, 22 live web systems",
          "s": true
        },
        {
          "t": "and",
          "s": false
        },
        {
          "t": "64 verified credentials",
          "s": true
        },
        {
          "t": "across data analytics, accounting, ERP, and security. So I know",
          "s": false
        },
        {
          "t": "exactly where operational logic breaks",
          "s": true
        },
        {
          "t": "between the spreadsheet, the database, and the interface,",
          "s": false
        },
        {
          "t": "and how to fix it",
          "s": true
        },
        {
          "t": "with clean, testable software.",
          "s": false
        }
      ]
    },
    "id": {
      "descriptor_top": "(Sistem Informasi · UDINUS)",
      "descriptor_scroll": "Terbuka Magang / KP 2027",
      "nav_home": "Beranda",
      "nav_process": "Proses",
      "nav_gallery": "Galeri",
      "nav_archive": "Arsip",
      "nav_about": "Profil",
      "nav_contact": "Hubungi",
      "hero_cta_cv": "Unduh CV",
      "hero_cta_contact": "Hubungi Saya",
      "hero_p1": "Spreadsheet hanya sanggup menopang operasional sampai batas tertentu. Begitu pesanan, stok bahan, tiket layanan, dan pembukuan terpecah di berkas berbeda, angka mulai tidak sinkron.",
      "hero_p2_strong": "Saya mahasiswa S1 Sistem Informasi FTC UDINUS yang membangun perangkat lunak untuk menutup celah tersebut.",
      "hero_p2_rest": " Dari simulator ERP bertingkat dan buku besar berpasangan hingga sandbox SQL dan hub audit ISO 27001, tiap sistem tayang langsung agar logikanya bisa diuji sendiri.",
      "hero_h1_muted": "Operasional sering macet di batas spreadsheet.",
      "hero_h1_strong": "Saya membangun sistem agar alurnya tetap rapi.",
      "kpi_1_val": "3,52",
      "kpi_1_lbl": "IPK di FTC UDINUS (85 SKS)",
      "kpi_2_val": "31",
      "kpi_2_lbl": "Proyek terdokumentasi (22 live)",
      "kpi_3_val": "64",
      "kpi_3_lbl": "Sertifikat Coursera terverifikasi",
      "reel_badge": "PRATINJAU SISTEM AKTIF",
      "reel_open": "Lihat",
      "dark_statement_a": "Keseharian teknis saya berkutat pada alur bisnis nyata: jurnal akuntansi, struktur stok BoM, service desk ITIL, skema basis data relasional, dan register risiko keamanan.",
      "dark_statement_b": " Antarmuka yang bersih baru berarti jika model data dan hitungannya tepat.",
      "stat1_num": "22",
      "stat1_desc": "Aplikasi web interaktif yang tayang aktif di GitHub Pages lengkap dengan kode sumber publik.",
      "stat2_num": "8",
      "stat2_desc": "Spesialisasi Coursera penuh dari IBM, Google, UIUC, Infosec, Packt, dan SkillUp.",
      "index_kicker": "Sistem dan bidang pilihan",
      "dark_close_title": "Sistem yang bisa langsung diuji, bukan sekadar slide.",
      "dark_close_body": "Di bawah ini lima aplikasi unggulan yang dibangun mengikuti kaidah Sistem Informasi nyata. Seluruh tampilan diambil langsung dari aplikasi yang sedang tayang.",
      "work_rail_intro": "Setiap sistem berangkat dari hambatan operasional spesifik: kekurangan stok, pelanggaran SLA, jurnal tidak seimbang, tabel anomali, atau kontrol audit yang tercecer.",
      "btn_case_study": "Studi Kasus",
      "btn_live_demo": "Demo Aktif",
      "btn_source": "GitHub",
      "work_footer_note": "Ingin memeriksa seluruh 31 proyek, 64 sertifikat terverifikasi, atau galeri tangkapan layar lengkap?",
      "btn_open_archive": "Buka Arsip Lengkap (31 + 64)",
      "btn_open_gallery": "Lihat Galeri Live",
      "about_kicker": "PROFIL SULTAN HERAWAN",
      "about_stmt_strong": "Mahasiswa S1 Sistem Informasi di Semarang yang fokus mengubah alur kerja rumit menjadi perangkat lunak yang jelas dan teruji.",
      "about_stmt_muted": " Memadukan analitik data, pemodelan proses bisnis, dan rekayasa web ringan.",
      "btn_read_about": "Profil & Pendidikan Lengkap",
      "process_kicker": "CARA KERJA",
      "process_title": "Tiga langkah dari alur berantakan ke sistem yang jalan.",
      "step1_title": "Petakan alur asli sebelum menulis kode",
      "step1_body": "Setiap pengerjaan dimulai dari entitas, aturan bisnis, dan titik rawan: hambatan proses BPMN, klasifikasi Bagan Akun, jendela SLA, atau normalisasi 1NF sampai 3NF. Menuntaskan kejelasan di awal mencegah logika kusut belakangan.",
      "step1_pills": [
        "BPMN & ERD",
        "Aturan domain dulu"
      ],
      "step2_title": "Bangun model data, logika, dan antarmuka dalam satu kesatuan",
      "step2_body": "Alih-alih menempelkan dashboard di atas skrip rapuh, saya menyusun perhitungan state yang deterministik, skema rapi, dan tampilan tenang agar angka terbaca cepat tanpa gangguan visual.",
      "step2_c1_t": "Model data",
      "step2_c1_d": "Skema ternormalisasi, foreign key jelas, dan jurnal sebagai sumber tunggal.",
      "step2_c2_t": "Logika bisnis",
      "step2_c2_d": "Validasi ketat: Debit = Kredit, kekurangan stok BoM, dan batas SLA.",
      "step2_c3_t": "Antarmuka",
      "step2_c3_d": "Tabel cepat dibaca, grafik SVG ringan, dan ekspor CSV atau cetak langsung.",
      "step2_pills": [
        "Ringan tanpa bloat",
        "State deterministik"
      ],
      "step3_title": "Uji dengan kasus batas sebelum diserahkan",
      "step3_body": "Sebelum ditayangkan, saya menguji hitungan dengan data batas dan memeriksa layar desktop hingga 390px. Navigasi keyboard dicek rapi, lalu aplikasi tayang di GitHub Pages agar mudah diuji tim.",
      "step3_pills": [
        "Uji kasus batas",
        "Tayang di GitHub Pages"
      ],
      "faq_kicker": "PERTANYAAN UMUM",
      "faq_title": "Hal yang biasa ditanyakan tim sebelum magang.",
      "faq_profile_role": "S1 Sistem Informasi · FTC UDINUS",
      "faq_profile_loc": "Semarang, Indonesia · Siap Kerja Praktik Feb-Mar 2027 dan magang teknis.",
      "faq_tab_internship": "Magang",
      "faq_tab_technical": "Teknis",
      "faq_tab_projects": "Proyek",
      "faq_tab_availability": "Jadwal",
      "prefooter_avail": "Terbuka Magang & Kerja Praktik (2027)",
      "prefooter_title": "Mencari intern Sistem Informasi yang terbiasa mengirim sistem jadi?",
      "prefooter_note_strong": "Muhammad Sultan Hafidz Herawan",
      "prefooter_note_body": "S1 Sistem Informasi, Fakultas Teknologi Cerdas (FTC), Universitas Dian Nuswantoro (UDINUS). Siap onsite di Semarang maupun remote.",
      "footer_nav": "navigasi",
      "footer_profiles": "profil",
      "footer_location": "lokasi",
      "footer_contact": "kontak",
      "footer_back_top": "Kembali ke atas",
      "footer_phil_label": "Prinsip",
      "footer_phil_body": "Perangkat lunak yang baik membangun kepercayaan lewat kejelasan. Ketika rekan tim bisa membuka alatnya, mengikuti angkanya, dan memverifikasi tiap aturan tanpa membaca panduan tebal, sistem itu bekerja sebagaimana mestinya.",
      "drawer_archive_title": "Arsip Proyek & Sertifikasi",
      "drawer_contact_title": "Kontak & Unduh CV",
      "tab_projects": "Proyek (31)",
      "tab_certs": "Sertifikat (64)",
      "search_projects": "Cari proyek berdasar judul, stack, atau bidang...",
      "search_certs": "Cari sertifikat berdasar judul, penerbit, atau jalur...",
      "copy": "Salin",
      "copied": "Tersalin",
      "about_wave": [
        {
          "t": "Saya merancang dan membangun",
          "s": false
        },
        {
          "t": "31 proyek, 22 sistem web aktif",
          "s": true
        },
        {
          "t": "serta",
          "s": false
        },
        {
          "t": "64 sertifikat terverifikasi",
          "s": true
        },
        {
          "t": "di bidang analitik data, akuntansi, ERP, dan keamanan TI. Saya paham",
          "s": false
        },
        {
          "t": "persis bagian mana alur kerja mulai macet",
          "s": true
        },
        {
          "t": "antara spreadsheet, basis data, dan antarmuka,",
          "s": false
        },
        {
          "t": "serta cara membereskannya",
          "s": true
        },
        {
          "t": "lewat perangkat lunak yang rapi dan teruji.",
          "s": false
        }
      ]
    }
  },
  "projects": [
    {
      "index": "01",
      "slug": "project-01",
      "cat": "data",
      "title": {
        "en": "Large-Scale E-Commerce Transaction Audit & Customer Segmentation",
        "id": "Audit Data Transaksi E-Commerce & Segmentasi Pelanggan Skala Besar"
      },
      "summary": {
        "en": "Audited and normalized 541,909 cross-border retail rows across 38 markets, cleaning return invoices and missing IDs into 397,884 verified records across 4,275 RFM customer profiles.",
        "id": "Mengaudit dan menormalisasi 541.909 baris transaksi ritel lintas negara (38 pasar), menyaring faktur retur dan ID kosong menjadi 397.884 baris bersih mencakup 4.275 profil RFM."
      },
      "tags": [
        "Python",
        "Pandas",
        "K-Means",
        "Apriori / FP-Growth"
      ],
      "repo": "",
      "demo": ""
    },
    {
      "index": "02",
      "slug": "project-02",
      "cat": "data",
      "title": {
        "en": "Automated Multi-Platform Operations & Notification Pipeline",
        "id": "Pipeline Otomasi Sinkronisasi Data & Notifikasi Multi-Platform"
      },
      "summary": {
        "en": "Scheduled Python services integrating external web portals and REST APIs with Markdown knowledge bases, webhook alerts, and Google Calendar.",
        "id": "Layanan penjadwal Python yang mengintegrasikan portal web dan REST API ke basis pengetahuan Markdown, notifikasi webhook, dan Google Calendar."
      },
      "tags": [
        "Python",
        "Playwright",
        "REST API",
        "Google Calendar"
      ],
      "repo": "",
      "demo": ""
    },
    {
      "index": "03",
      "slug": "project-03",
      "cat": "data",
      "title": {
        "en": "Unified Knowledge Indexing Hub & API Routing Service",
        "id": "Hub Indeks Pengetahuan Terpadu & Layanan Routing API"
      },
      "summary": {
        "en": "Local HTTP/MCP integration service with SQLite FTS5 full-text search indexing across structured Markdown repositories and automated multi-endpoint routing.",
        "id": "Layanan integrasi HTTP/MCP lokal dengan pencarian teks penuh SQLite FTS5 untuk repositori Markdown terstruktur serta routing permintaan lintas endpoint."
      },
      "tags": [
        "HTTP / MCP",
        "SQLite FTS5",
        "Python",
        "Markdown"
      ],
      "repo": "",
      "demo": ""
    },
    {
      "index": "04",
      "slug": "project-04",
      "cat": "data",
      "title": {
        "en": "Cross-Device Hardware Configuration Suite (Windows Desktop)",
        "id": "Sistem Konfigurasi Perangkat Keras Terpadu (Aplikasi Desktop Windows)"
      },
      "summary": {
        "en": "Lightweight Rust Win32 tray daemon paired with a PyQt6 configuration UI managing USB-HID button maps, sensor profiles, and lighting across 4 peripherals.",
        "id": "Tray daemon ringan berbasis Rust Win32 bersama antarmuka PyQt6 untuk mengelola pemetaan tombol USB-HID, profil sensor, dan pencahayaan 4 perangkat."
      },
      "tags": [
        "Rust Win32",
        "PyQt6",
        "USB-HID"
      ],
      "repo": "",
      "demo": ""
    },
    {
      "index": "05",
      "slug": "project-05",
      "cat": "systems",
      "title": {
        "en": "Commercial Venture Blueprint & P&L Financial Model (Wadhwani 97%)",
        "id": "Perencanaan Model Bisnis & Proyeksi Keuangan P&L (Wadhwani 97%)"
      },
      "summary": {
        "en": "End-to-end service venture blueprint developed under the Wadhwani Entrepreneurship program (97% progress), featuring a structured multi-period Excel P&L model and 10-minute pitch deck.",
        "id": "Rencana bisnis layanan komersial pada program Wadhwani Entrepreneurship (progres 97%), lengkap dengan proyeksi P&L Excel multi-periode dan dek presentasi 10 menit."
      },
      "tags": [
        "Business Model",
        "Excel P&L",
        "Pitch Deck"
      ],
      "repo": "",
      "demo": ""
    },
    {
      "index": "06",
      "slug": "project-06",
      "cat": "systems",
      "title": {
        "en": "Mahar Indah Kudus: Custom Order IS Architecture",
        "id": "Mahar Indah Kudus: Arsitektur SI Pemesanan Kustom"
      },
      "summary": {
        "en": "Dual structured and object-oriented analysis (As-Is/To-Be, Fishbone, Use Case, DFD Level 0-1, and e-commerce UI prototype) for a Kudus UMKM.",
        "id": "Analisis terstruktur dan berorientasi objek (As-Is/To-Be, Fishbone, Use Case, DFD Level 0-1, serta prototipe antarmuka e-commerce) untuk UMKM di Kudus."
      },
      "tags": [
        "Use Case",
        "DFD Level 0-1",
        "Fishbone",
        "UI Prototype"
      ],
      "repo": "",
      "demo": ""
    },
    {
      "index": "07",
      "slug": "rfm-customer-segmentation-studio",
      "cat": "data",
      "title": {
        "en": "RFM Customer Segmentation & K-Means Studio",
        "id": "Studio Segmentasi Pelanggan RFM & K-Means"
      },
      "summary": {
        "en": "Interactive cohort explorer for 4,275 buyers with R/F/M weight sliders, dynamic SVG quadrant charts, campaign playbooks, custom CSV paste, and export.",
        "id": "Eksplorasi kohort 4.275 pembeli dengan slider bobot R/F/M, grafik kuadran SVG dinamis, strategi kampanye, impor CSV kustom, dan ekspor data."
      },
      "tags": [
        "RFM",
        "K-Means",
        "SVG Charts",
        "CSV Export"
      ],
      "repo": "https://github.com/E6nola/rfm-customer-segmentation-studio",
      "demo": "https://e6nola.github.io/rfm-customer-segmentation-studio/"
    },
    {
      "index": "08",
      "slug": "sql-query-sandbox-si",
      "cat": "data",
      "title": {
        "en": "SQL Query Sandbox & 1NF-3NF Workbench",
        "id": "Sandbox Kueri SQL & Normalisasi 1NF-3NF"
      },
      "summary": {
        "en": "Client-side relational SQL playground supporting JOIN, WHERE, GROUP BY, aggregates, and interactive step-by-step Unnormalized to 3NF decomposition.",
        "id": "Sandbox SQL relasional di browser dengan dukungan JOIN, WHERE, GROUP BY, agregasi, serta simulasi dekomposisi Unnormalized hingga 3NF."
      },
      "tags": [
        "SQL Engine",
        "ERD",
        "1NF-3NF",
        "CSV Export"
      ],
      "repo": "https://github.com/E6nola/sql-query-sandbox-si",
      "demo": "https://e6nola.github.io/sql-query-sandbox-si/"
    },
    {
      "index": "09",
      "slug": "venture-bep-pl-planner",
      "cat": "data",
      "title": {
        "en": "Venture BEP, Unit Economics & P&L Planner",
        "id": "Perencana BEP, Unit Economics & P&L Bisnis"
      },
      "summary": {
        "en": "Interactive financial cockpit calculating Break-Even Point, LTV/CAC, runway months, 12-month SVG BEP intersection chart, and scenario modeling.",
        "id": "Kokpit keuangan interaktif menghitung Break-Even Point, rasio LTV/CAC, runway kas, grafik titik impas SVG 12 bulan, dan skenario sensitivitas."
      },
      "tags": [
        "BEP Analysis",
        "LTV / CAC",
        "12M P&L",
        "SVG Chart"
      ],
      "repo": "https://github.com/E6nola/venture-bep-pl-planner",
      "demo": "https://e6nola.github.io/venture-bep-pl-planner/"
    },
    {
      "index": "10",
      "slug": "erp-mrp-order-simulator",
      "cat": "systems",
      "title": {
        "en": "Custom Order ERP & MRP-to-Ledger Simulator",
        "id": "Simulator ERP Pemesanan & MRP ke Buku Besar"
      },
      "summary": {
        "en": "Multi-level Bill of Materials explosion, stock shortfall check, Order-to-GL workflow pipeline, and automated double-entry accounting journal preview.",
        "id": "Simulasi eksplosi Bill of Materials, analisis kekurangan stok, alur Order hingga posting Buku Besar, dan pratinjau jurnal akuntansi otomatis."
      },
      "tags": [
        "ERP",
        "MRP / BOM",
        "General Ledger",
        "LocalStorage"
      ],
      "repo": "https://github.com/E6nola/erp-mrp-order-simulator",
      "demo": "https://e6nola.github.io/erp-mrp-order-simulator/"
    },
    {
      "index": "11",
      "slug": "iso27001-audit-checklist-hub",
      "cat": "systems",
      "title": {
        "en": "ISO/IEC 27001:2022 Annex A Audit Hub",
        "id": "Hub Audit ISO/IEC 27001:2022 & Register Risiko"
      },
      "summary": {
        "en": "Annex A security control compliance tracker paired with a live 5x5 Likelihood-by-Impact SVG risk heatmap, evidence logging, and printable audit brief.",
        "id": "Pelacak kepatuhan kontrol Annex A ISO 27001 dengan peta risiko 5x5 SVG dinamis, catatan bukti audit, serta ekspor laporan siap cetak."
      },
      "tags": [
        "ISO 27001",
        "Risk Heatmap",
        "Audit Report"
      ],
      "repo": "https://github.com/E6nola/iso27001-audit-checklist-hub",
      "demo": "https://e6nola.github.io/iso27001-audit-checklist-hub/"
    },
    {
      "index": "12",
      "slug": "qa-test-matrix-workbench",
      "cat": "systems",
      "title": {
        "en": "Black-Box EP/BVA & McCabe Complexity Workbench",
        "id": "Workbench QA Black-Box EP/BVA & Kompleksitas McCabe"
      },
      "summary": {
        "en": "Generates Boundary Value & Equivalence Partition test suites, computes Cyclomatic Complexity V(G) with SVG flow graphs, and tracks QA execution.",
        "id": "Menghasilkan test case Equivalence Partitioning & BVA, menghitung V(G) McCabe dengan flow graph SVG, serta mencatat status eksekusi QA."
      },
      "tags": [
        "EP / BVA",
        "Cyclomatic V(G)",
        "QA Matrix"
      ],
      "repo": "https://github.com/E6nola/qa-test-matrix-workbench",
      "demo": "https://e6nola.github.io/qa-test-matrix-workbench/"
    },
    {
      "index": "13",
      "slug": "accounting-ledger-neraca-si",
      "cat": "systems",
      "title": {
        "en": "Double-Entry General Ledger, Trial Balance & Neraca",
        "id": "Sistem Informasi Akuntansi: Jurnal, Buku Besar & Neraca"
      },
      "summary": {
        "en": "Accounting IS simulator enforcing Debit = Credit entry validation with live General Ledger T-accounts, Trial Balance, Income Statement, and Balance Sheet.",
        "id": "Simulator SIA pencatatan berpasangan (Debit = Kredit) dengan Buku Besar, Neraca Saldo seimbang, Laporan Laba Rugi, dan Neraca otomatis."
      },
      "tags": [
        "Double-Entry",
        "General Ledger",
        "Financial Reports"
      ],
      "repo": "https://github.com/E6nola/accounting-ledger-neraca-si",
      "demo": "https://e6nola.github.io/accounting-ledger-neraca-si/"
    },
    {
      "index": "14",
      "slug": "it-service-desk-itsm-board",
      "cat": "systems",
      "title": {
        "en": "ITIL v4 Service Desk, SLA & Change Portal",
        "id": "Portal IT Service Desk ITIL v4, SLA & Manajemen Perubahan"
      },
      "summary": {
        "en": "Manages P1-P4 incidents with live SLA countdown trackers, Change Advisory Board risk scoring, ticket lifecycle actions, and SVG SLA charts.",
        "id": "Pengelolaan insiden P1-P4 dengan pemantau target SLA, kalkulator risiko Change Advisory Board, pembaruan status tiket, dan grafik SLA SVG."
      },
      "tags": [
        "ITIL v4",
        "SLA Tracking",
        "Change Risk"
      ],
      "repo": "https://github.com/E6nola/it-service-desk-itsm-board",
      "demo": "https://e6nola.github.io/it-service-desk-itsm-board/"
    },
    {
      "index": "15",
      "slug": "process-kpi-fishbone-mapper",
      "cat": "systems",
      "title": {
        "en": "As-Is vs To-Be & Ishikawa Fishbone Studio",
        "id": "Studio Efisiensi Proses As-Is/To-Be & Diagram Fishbone"
      },
      "summary": {
        "en": "Compares manual vs automated cycle times to quantify annual hours saved alongside an interactive 6M Ishikawa Fishbone SVG diagram builder.",
        "id": "Membandingkan waktu siklus proses manual vs terotomasi untuk menghitung penghematan jam tahunan serta membangun diagram Fishbone 6M SVG."
      },
      "tags": [
        "As-Is / To-Be",
        "Ishikawa 6M",
        "KPI Scorecard"
      ],
      "repo": "https://github.com/E6nola/process-kpi-fishbone-mapper",
      "demo": "https://e6nola.github.io/process-kpi-fishbone-mapper/"
    },
    {
      "index": "16",
      "slug": "umkm-pos-inventory-hub",
      "cat": "web",
      "title": {
        "en": "UMKM Point-of-Sale & FIFO Inventory Hub",
        "id": "Sistem Kasir POS UMKM & Valuasi Stok FIFO"
      },
      "summary": {
        "en": "Interactive cashier checkout with SKU search, Cash/QRIS settlement, printable receipts, automatic stock deduction, and FIFO inventory movement ledger.",
        "id": "Antarmuka kasir interaktif dengan pencarian SKU, pembayaran Tunai/QRIS, struk siap cetak, pemotongan stok otomatis, dan buku mutasi FIFO."
      },
      "tags": [
        "Point of Sale",
        "FIFO Ledger",
        "Receipt Print"
      ],
      "repo": "https://github.com/E6nola/umkm-pos-inventory-hub",
      "demo": "https://e6nola.github.io/umkm-pos-inventory-hub/"
    },
    {
      "index": "17",
      "slug": "kursrupiah-live",
      "cat": "web",
      "title": {
        "en": "Executive IDR FX & Treasury Monitor",
        "id": "Monitor Kurs Rupiah & Kalkulator Spread Treasury"
      },
      "summary": {
        "en": "Live IDR currency dashboard featuring multi-currency conversion, 30-day SVG trend chart, bank spread/fee estimator, and persistent pinned watchlist.",
        "id": "Dashboard nilai tukar Rupiah dengan konversi multi-mata uang, grafik tren 30 hari SVG, kalkulator spread bank, dan watchlist tersimpan."
      },
      "tags": [
        "REST API",
        "SVG Charts",
        "LocalStorage"
      ],
      "repo": "https://github.com/E6nola/kursrupiah-live",
      "demo": "https://e6nola.github.io/kursrupiah-live/"
    },
    {
      "index": "18",
      "slug": "portal-bansos-sembako",
      "cat": "web",
      "title": {
        "en": "Social Aid Distribution & Transparency Portal",
        "id": "Portal Transparansi & Pelacakan Bansos Sembako"
      },
      "summary": {
        "en": "Citizen-facing aid portal featuring NIK/district lookup, regional allocation SVG chart, warehouse batch status tracker, and verified receipt reporting.",
        "id": "Portal distribusi bantuan publik dengan pencarian NIK/wilayah, grafik alokasi SVG, pelacak batch gudang, dan formulir verifikasi penerimaan."
      },
      "tags": [
        "Civic Portal",
        "SVG Charts",
        "Lookup & Audit"
      ],
      "repo": "https://github.com/E6nola/portal-bansos-sembako",
      "demo": "https://e6nola.github.io/portal-bansos-sembako/"
    },
    {
      "index": "19",
      "slug": "landing-page-produk-mouse",
      "cat": "web",
      "title": {
        "en": "Pulsar X2H Interactive Showcase & Grip Fit Tool",
        "id": "Showcase Produk Mouse & Kalkulator Ergonomi Genggaman"
      },
      "summary": {
        "en": "Monochrome flagship hardware storefront featuring a hand-size & grip-style fit calculator, 3-mouse spec comparator, and saved configurator drawer.",
        "id": "Etalase perangkat keras monokrom dengan kalkulator kecocokan ukuran tangan, komparator spesifikasi 3 mouse kompetitor, dan laci konfigurasi."
      },
      "tags": [
        "Product UI",
        "Fit Calculator",
        "Spec Comparator"
      ],
      "repo": "https://github.com/E6nola/landing-page-produk-mouse",
      "demo": "https://e6nola.github.io/landing-page-produk-mouse/"
    },
    {
      "index": "20",
      "slug": "katalog-audio-hardware",
      "cat": "web",
      "title": {
        "en": "Studio Audio Hardware Catalog & Comparator",
        "id": "Katalog Audio Studio & Komparator Spesifikasi"
      },
      "summary": {
        "en": "Faceted audio hardware explorer with price/impedance filters, 3-slot side-by-side comparison modal, and inline SVG frequency-response profiles.",
        "id": "Katalog perangkat audio studio dengan filter harga/impedansi, modal perbandingan 3 produk sejajar, serta grafik respons frekuensi SVG."
      },
      "tags": [
        "Faceted Search",
        "SVG Response",
        "Comparator"
      ],
      "repo": "https://github.com/E6nola/katalog-audio-hardware",
      "demo": "https://e6nola.github.io/katalog-audio-hardware/"
    },
    {
      "index": "21",
      "slug": "portal-berita-multimedia",
      "cat": "web",
      "title": {
        "en": "Campus & Tech Multimedia Newsroom",
        "id": "Portal Berita Multimedia Kampus & Teknologi"
      },
      "summary": {
        "en": "Swiss broadsheet newsroom with category filters, live search, article reader modal, persisted bookmarks, embedded video playback speed controls, and desk intake.",
        "id": "Portal berita editorial dengan filter kategori, pencarian langsung, modal pembaca artikel, bookmark tersimpan, kontrol video, dan form konsultasi."
      },
      "tags": [
        "Editorial Grid",
        "Reader Modal",
        "Bookmarks"
      ],
      "repo": "https://github.com/E6nola/portal-berita-multimedia",
      "demo": "https://e6nola.github.io/portal-berita-multimedia/"
    },
    {
      "index": "22",
      "slug": "katalog-kuliner-kebab",
      "cat": "web",
      "title": {
        "en": "Artisan Kebab Catalog & WhatsApp Checkout",
        "id": "Katalog Kuliner Kebab & Generator Pesanan WhatsApp"
      },
      "summary": {
        "en": "Interactive culinary storefront with category/spice filters, item customization modal, persisted shopping cart drawer, and one-click WhatsApp order formatter.",
        "id": "Katalog kuliner interaktif dengan filter kategori/pedas, kustomisasi porsi, keranjang belanja persisten, dan pembuat pesan order WhatsApp otomatis."
      },
      "tags": [
        "Custom Order",
        "Cart Drawer",
        "WhatsApp API"
      ],
      "repo": "https://github.com/E6nola/katalog-kuliner-kebab",
      "demo": "https://e6nola.github.io/katalog-kuliner-kebab/"
    },
    {
      "index": "23",
      "slug": "perpustakaan-mvc-php",
      "cat": "web",
      "title": {
        "en": "Library Circulation System (PHP MVC)",
        "id": "Sistem Manajemen Sirkulasi Perpustakaan (MVC)"
      },
      "summary": {
        "en": "Native PHP 8 MVC engine paired with an interactive client-side Live Demo featuring ISBN search, borrow/return workflows, overdue fine calc, and SVG loan stats.",
        "id": "Aplikasi PHP 8 MVC dilengkapi Live Demo interaktif: pencarian ISBN, alur pinjam/kembali, kalkulator denda keterlambatan, dan grafik sirkulasi SVG."
      },
      "tags": [
        "PHP 8",
        "MySQL",
        "MVC Pattern",
        "Live Demo"
      ],
      "repo": "https://github.com/E6nola/perpustakaan-mvc-php",
      "demo": "https://e6nola.github.io/perpustakaan-mvc-php/"
    },
    {
      "index": "24",
      "slug": "mahasiswa-crud-livesearch",
      "cat": "web",
      "title": {
        "en": "Student Directory Live Search & Export",
        "id": "Portal Data Mahasiswa Live Search & Ekspor"
      },
      "summary": {
        "en": "PHP MVC student directory + Dompdf/PhpSpreadsheet backend alongside a live interactive web demo with instant NIM search, GPA filters, and CSV/Print exports.",
        "id": "Direktori mahasiswa PHP MVC dengan live search AJAX, filter fakultas/IPK, CRUD tersimpan, serta ekspor CSV/cetak laporan di browser."
      },
      "tags": [
        "PHP",
        "AJAX",
        "CSV / Print",
        "Live Demo"
      ],
      "repo": "https://github.com/E6nola/mahasiswa-crud-livesearch",
      "demo": "https://e6nola.github.io/mahasiswa-crud-livesearch/"
    },
    {
      "index": "25",
      "slug": "inventaris-atk-php",
      "cat": "web",
      "title": {
        "en": "Office Asset Inventory & Valuation Dashboard",
        "id": "Dashboard Inventaris & Valuasi Aset ATK"
      },
      "summary": {
        "en": "PDO inventory tracker with an interactive static demo offering category valuation SVG bars, quick stock adjustments with audit trail, and low-stock alerts.",
        "id": "Sistem inventaris PDO dilengkapi demo langsung berisi grafik valuasi per kategori SVG, penyesuaian stok cepat dengan log audit, dan peringatan stok menipis."
      },
      "tags": [
        "PHP",
        "MySQL PDO",
        "Valuation SVG",
        "Live Demo"
      ],
      "repo": "https://github.com/E6nola/inventaris-atk-php",
      "demo": "https://e6nola.github.io/inventaris-atk-php/"
    },
    {
      "index": "26",
      "slug": "crud-inventaris-dasar",
      "cat": "web",
      "title": {
        "en": "Warehouse Stock & SKU Assets CRUD",
        "id": "Manajemen Stok Gudang & Aset SKU (CRUD)"
      },
      "summary": {
        "en": "PHP/MySQL warehouse asset manager with a live browser demo seeded with 20 SKUs, stock-health filters, inline quantity controls, and CSV export.",
        "id": "Aplikasi inventaris gudang PHP/MySQL dengan demo interaktif berisi 20 SKU awal, filter kesehatan stok, kontrol kuantitas langsung, dan ekspor CSV."
      },
      "tags": [
        "PHP",
        "MySQL",
        "Stock Ledger",
        "Live Demo"
      ],
      "repo": "https://github.com/E6nola/crud-inventaris-dasar",
      "demo": "https://e6nola.github.io/crud-inventaris-dasar/"
    },
    {
      "index": "27",
      "slug": "manajemen-tugas-kuliah",
      "cat": "web",
      "title": {
        "en": "Academic Task & Deadline Kanban Tracker",
        "id": "Manajemen Tugas Kuliah (Kanban & Beban SKS)"
      },
      "summary": {
        "en": "Student assignment workspace with Kanban + Table view toggle, deadline urgency badges, SVG course workload distribution chart, and CRUD persistence.",
        "id": "Aplikasi pelacakan tugas kuliah dengan tampilan Kanban & Tabel, indikator tenggat waktu, grafik beban mata kuliah SVG, dan penyimpanan lokal."
      },
      "tags": [
        "PHP",
        "Kanban UI",
        "SVG Chart",
        "Live Demo"
      ],
      "repo": "https://github.com/E6nola/manajemen-tugas-kuliah",
      "demo": "https://e6nola.github.io/manajemen-tugas-kuliah/"
    },
    {
      "index": "28",
      "slug": "cek-ongkir-rajaongkir",
      "cat": "web",
      "title": {
        "en": "Multi-Courier Volumetric Shipping Estimator",
        "id": "Kalkulator Tarif & Volumetrik Multi-Kurir"
      },
      "summary": {
        "en": "RajaOngkir PHP integration paired with a live tariff comparison studio across JNE, POS, TIKI, SiCepat, and J&T with dimensional weight calculation.",
        "id": "Integrasi RajaOngkir PHP disertai demo langsung komparasi ongkir JNE, POS, TIKI, SiCepat, dan J&T lengkap dengan kalkulator berat volumetrik."
      },
      "tags": [
        "PHP",
        "REST API",
        "Volumetric Calc",
        "Live Demo"
      ],
      "repo": "https://github.com/E6nola/cek-ongkir-rajaongkir",
      "demo": "https://e6nola.github.io/cek-ongkir-rajaongkir/"
    },
    {
      "index": "29",
      "slug": "project-29",
      "cat": "systems",
      "title": {
        "en": "Legacy-to-ERP Architecture Transformation",
        "id": "Transformasi Arsitektur Legacy ke ERP"
      },
      "summary": {
        "en": "Case study integrating fragmented sales, production (MRP/BOM), procurement, and accounting into unified ERP modules.",
        "id": "Studi kasus integrasi silo penjualan, produksi (MRP/BOM), pengadaan, dan akuntansi ke dalam modul ERP terpadu."
      },
      "tags": [
        "ERP",
        "MRP / BOM",
        "As-Is / To-Be"
      ],
      "repo": "",
      "demo": ""
    },
    {
      "index": "30",
      "slug": "project-30",
      "cat": "systems",
      "title": {
        "en": "E-Commerce Black-Box & White-Box Test Matrix",
        "id": "Matriks Uji Black-Box & White-Box E-Commerce"
      },
      "summary": {
        "en": "Structured functional test cases (EP/BVA) paired with Flow Graph and Cyclomatic Complexity basis path coverage.",
        "id": "Penyusunan test case Black-Box (EP/BVA) serta analisis Flow Graph & Cyclomatic Complexity White-Box."
      },
      "tags": [
        "Test Matrix",
        "EP / BVA",
        "Cyclomatic Complexity"
      ],
      "repo": "",
      "demo": ""
    },
    {
      "index": "31",
      "slug": "Dirustverse",
      "cat": "systems",
      "title": {
        "en": "Dirustverse (Native Android Client with Rust JNI)",
        "id": "Dirustverse (Klien Android Native + Rust JNI)"
      },
      "summary": {
        "en": "Native Android client for UDINUS SiAdin/DINUSVERSE built with a Rust JNI core, T-30m class reminders, and semester attendance summaries.",
        "id": "Klien Android native untuk DINUSVERSE/SiAdin UDINUS dengan Rust JNI Core, pengingat kelas T-30m, dan rekap presensi semester."
      },
      "tags": [
        "Rust JNI",
        "Kotlin",
        "Android"
      ],
      "repo": "https://github.com/E6nola/Dirustverse",
      "demo": ""
    }
  ],
  "certificates": [
    {
      "index": "01",
      "title": "IBM Business Intelligence (BI) Analyst Professional Certificate",
      "issuer": "IBM · SkillUp",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/specialization/7X2MGDIOXVT2",
      "type": "Spesialisasi",
      "category": "data"
    },
    {
      "index": "02",
      "title": "Applied Data Science Specialization",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/specialization/GOIOZRLKP4OJ",
      "type": "Spesialisasi",
      "category": "data"
    },
    {
      "index": "03",
      "title": "Google Digital Marketing & E-commerce Professional Certificate",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/specialization/07JPZ5Y6H259",
      "type": "Spesialisasi",
      "category": "marketing"
    },
    {
      "index": "04",
      "title": "Data Mining Specialization",
      "issuer": "University of Illinois Urbana-Champaign",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/specialization/0LZVXCBNAD1B",
      "type": "Spesialisasi",
      "category": "data"
    },
    {
      "index": "05",
      "title": "Google Data Analytics Professional Certificate",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/specialization/U385LP27KU2J",
      "type": "Spesialisasi",
      "category": "data"
    },
    {
      "index": "06",
      "title": "Enterprise Data Integration, Governance and Architecture Specialization",
      "issuer": "SkillUp",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/specialization/1VFNQXVD057R",
      "type": "Spesialisasi",
      "category": "enterprise"
    },
    {
      "index": "07",
      "title": "CISA: Certified Information Systems Auditor Specialization",
      "issuer": "Packt",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/specialization/1Q4Q9UW3MP6U",
      "type": "Spesialisasi",
      "category": "keamanan"
    },
    {
      "index": "08",
      "title": "Certified Information Systems Security Professional (CISSP) Specialization",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/specialization/UNOF3GNI1BRN",
      "type": "Spesialisasi",
      "category": "keamanan"
    },
    {
      "index": "09",
      "title": "Advanced Data Visualization with Tableau",
      "issuer": "SkillUp",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/9LWILMUHFKO6",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "10",
      "title": "Applied Data Science Capstone",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/CCWZ576ZF5ZG",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "11",
      "title": "The Business Intelligence (BI) Analyst Capstone Project",
      "issuer": "SkillUp",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/JT0RU1DMZ9QU",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "12",
      "title": "Data Visualization with Python",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/B4CF4T5YVHWN",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "13",
      "title": "Data Analysis with Python",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/A1MXO69JWY65",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "14",
      "title": "Getting Started with Tableau",
      "issuer": "SkillUp",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/A4NJGB8VKINX",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "15",
      "title": "Statistical Analysis Fundamentals using Excel",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/A3P1M1FFJP02",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "16",
      "title": "Data Warehouse Fundamentals",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/CYIXYK2OO1N7",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "17",
      "title": "Introduction to Relational Databases (RDBMS)",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/NJ1O0PRON1NB",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "18",
      "title": "Data Visualization and Dashboards with Excel and Cognos",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/64RAKPTHA30H",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "19",
      "title": "Excel Basics for Data Analysis",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/IVSL0R76JR0T",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "20",
      "title": "Make the Sale: Build, Launch, and Manage E-commerce Stores",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/DGCLN7R8QO1B",
      "type": "Kursus",
      "category": "marketing"
    },
    {
      "index": "21",
      "title": "Python Project for Data Science",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/AC12MC7224YR",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "22",
      "title": "Text Mining and Analytics",
      "issuer": "University of Illinois Urbana-Champaign",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/60XAG09I8XCC",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "23",
      "title": "Assess for Success: Marketing Analytics and Measurement",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/VMH6WOVHDQ46",
      "type": "Kursus",
      "category": "marketing"
    },
    {
      "index": "24",
      "title": "Python for Data Science, AI & Development",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/VHZ0ISNR1UOX",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "25",
      "title": "Business Intelligence (BI) Essentials",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/ICV4EXMVEVWO",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "26",
      "title": "Generative AI: Elevate your Business Intelligence Career",
      "issuer": "SkillUp",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/EBRCT2V04RT1",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "27",
      "title": "Think Outside the Inbox: Email Marketing",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/X68C89Z4BLGH",
      "type": "Kursus",
      "category": "marketing"
    },
    {
      "index": "28",
      "title": "Satisfaction Guaranteed: Develop Customer Loyalty Online",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/87N3T1TEBS74",
      "type": "Kursus",
      "category": "marketing"
    },
    {
      "index": "29",
      "title": "From Likes to Leads: Interact with Customers Online",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/WQXGRA4KA9H4",
      "type": "Kursus",
      "category": "marketing"
    },
    {
      "index": "30",
      "title": "Attract and Engage Customers with Digital Marketing",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/LB9PNP6YI8ZK",
      "type": "Kursus",
      "category": "marketing"
    },
    {
      "index": "31",
      "title": "SQL: A Practical Introduction for Querying Databases",
      "issuer": "IBM",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/ECUUZFQ5FUPH",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "32",
      "title": "Foundations of Digital Marketing and E-commerce",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/X10B3Q88SHYM",
      "type": "Kursus",
      "category": "marketing"
    },
    {
      "index": "33",
      "title": "CISSP Domain 2: Asset Security",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/TRG4DYUSAN8S",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "34",
      "title": "CISSP Domain 7: Security Operations",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/1MNKNZJ3QNU9",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "35",
      "title": "Data Mining Project",
      "issuer": "University of Illinois Urbana-Champaign",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/EM7VVTLBTWYJ",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "36",
      "title": "Accelerate Your Job Search with AI",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/YZFZK8OUEYVH",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "37",
      "title": "Google Data Analytics Capstone: Complete a Case Study",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/1R3I6XU8PEMD",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "38",
      "title": "Enterprise Data Architecture and Operations",
      "issuer": "SkillUp",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/2FU2NZ00YZA8",
      "type": "Kursus",
      "category": "enterprise"
    },
    {
      "index": "39",
      "title": "Prepare Data for Exploration",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/ZWNLG215SUAL",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "40",
      "title": "Analyze Data to Answer Questions",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/Q2LQDYV4I8YV",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "41",
      "title": "Share Data Through the Art of Visualization",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/SJV86VNSSG5Y",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "42",
      "title": "Process Data from Dirty to Clean",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/DS6G4L7GE4J7",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "43",
      "title": "Introduction to Data Analysis Using Python",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/X73AVT1CDVG5",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "44",
      "title": "Protection of Information Assets",
      "issuer": "Packt",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/OEZII0JZCVRB",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "45",
      "title": "Information Systems Operations and Business Resiliency",
      "issuer": "Packt",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/6NILO7J4PX6O",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "46",
      "title": "Systems Acquisition, Development and Implementation",
      "issuer": "Packt",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/ESQE297LBP6M",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "47",
      "title": "Ask Questions to Make Data-Driven Decisions",
      "issuer": "Google",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/9A0WBBY2ZMEK",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "48",
      "title": "Text Retrieval and Search Engines",
      "issuer": "University of Illinois Urbana-Champaign",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/YGVGO7KIHX6A",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "49",
      "title": "Governance and Management of IT",
      "issuer": "Packt",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/70JBSI3X3WGP",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "50",
      "title": "Information Systems Auditing and Governance",
      "issuer": "Packt",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/RDOAUE2FBFM4",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "51",
      "title": "CISSP Domain 8: Software development security",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/OP07HTML7FGT",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "52",
      "title": "CISSP Domain 6: Security Assessment and Testing",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/7WK887IAWLDZ",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "53",
      "title": "CISSP Domain 5: Identity and Access Management (IAM)",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/OEOPWU82QIXJ",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "54",
      "title": "CISSP Domain 4: Communication and Network Security",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/ASQ98TXZQ6MI",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "55",
      "title": "CISSP Domain 3: Security Architecture and Engineering",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/EJBIH64RCSMN",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "56",
      "title": "CISSP Domain 1: Security and Risk Management",
      "issuer": "Infosec",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/QNV3ID685DF4",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "57",
      "title": "Cluster Analysis in Data Mining",
      "issuer": "University of Illinois Urbana-Champaign",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/MA5UEC4B64C4",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "58",
      "title": "Pattern Discovery in Data Mining",
      "issuer": "University of Illinois Urbana-Champaign",
      "date": "October 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/1AO1OZXSOZ8Y",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "59",
      "title": "Data Visualization",
      "issuer": "University of Illinois Urbana-Champaign",
      "date": "September 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/XJXVKTZUX470",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "60",
      "title": "Data Privacy, Security, Governance, Risk and Compliance",
      "issuer": "SkillUp",
      "date": "September 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/5KJAMF5Q5UW3",
      "type": "Kursus",
      "category": "keamanan"
    },
    {
      "index": "61",
      "title": "Foundations: Data, Data, Everywhere",
      "issuer": "Google",
      "date": "April 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/FA5MULWTI470",
      "type": "Kursus",
      "category": "data"
    },
    {
      "index": "62",
      "title": "TOGAF 10 Foundation",
      "issuer": "EDUCBA",
      "date": "April 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/P77UVPVWDDX5",
      "type": "Kursus",
      "category": "enterprise"
    },
    {
      "index": "63",
      "title": "Data Integration, Data Storage, & Data Migration",
      "issuer": "SkillUp",
      "date": "April 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/JPRZ3DA4TXWX",
      "type": "Kursus",
      "category": "enterprise"
    },
    {
      "index": "64",
      "title": "Enterprise Systems",
      "issuer": "University of Minnesota",
      "date": "April 2026",
      "url": "https://www.coursera.org/account/accomplishments/verify/QBVX0GYS0H0O",
      "type": "Kursus",
      "category": "enterprise"
    }
  ]
};
