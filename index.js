

    // ==================== SAMPLE DATA ====================
    let tables = [
      { id: 'T01', name: 'Table 01', chairs: 2, zone: 'Main Dining Hall', status: 'available' },
      { id: 'T02', name: 'Table 02', chairs: 4, zone: 'Main Dining Hall', status: 'reserved' },
      { id: 'T03', name: 'Table 03', chairs: 4, zone: 'Main Dining Hall', status: 'available' },
      { id: 'T04', name: 'Table 04', chairs: 6, zone: 'Main Dining Hall', status: 'held' },
      { id: 'T05', name: 'Table 05', chairs: 8, zone: 'Terrace', status: 'available' },
      { id: 'T06', name: 'Table 06', chairs: 10, zone: 'VIP Lounge', status: 'reserved' },
      { id: 'T07', name: 'Table 07', chairs: 2, zone: 'Terrace', status: 'available' },
      { id: 'T08', name: 'Table 08', chairs: 4, zone: 'Terrace', status: 'unavailable' },
      { id: 'T09', name: 'Table 09', chairs: 6, zone: 'VIP Lounge', status: 'available' },
      { id: 'T10', name: 'Table 10', chairs: 10, zone: 'VIP Lounge', status: 'reserved' }
    ];

    let bookings = [
      { id: 'BK-2026-101', name: 'Mr. Rohan Wijesinghe', phone: '+94 77 412 8890', type: 'Dining Reservation', date: '2026-12-28', time: '19:00 - 21:00', guests: 4, table: 'Table 02', status: 'Confirmed', total: 24000, advance: 10000, method: 'Card', payStatus: 'Advance Paid', notes: 'Anniversary dessert note' },
      { id: 'BK-2026-102', name: 'Dr. Amara Perera', phone: '+94 71 298 4412', type: 'Family Gathering', date: '2026-12-28', time: '19:00 - 21:00', guests: 10, table: 'Table 06', status: 'Confirmed', total: 85000, advance: 85000, method: 'Bank Transfer', payStatus: 'Fully Paid', notes: 'VIP Lounge quiet corner' },
      { id: 'BK-2026-103', name: 'Dilshan Silva', phone: '+94 76 551 0932', type: 'Birthday Party', date: '2026-12-28', time: '20:30 - 22:30', guests: 18, table: 'Terrace + Table 05', status: 'Pending', total: 145000, advance: 50000, method: 'Cash', payStatus: 'Partially Paid', notes: 'Chocolate cake at 21:30' },
      { id: 'BK-2026-104', name: 'Nadeesha Fernando', phone: '+94 77 880 1122', type: 'Corporate Function', date: '2026-12-29', time: '12:30 - 14:30', guests: 10, table: 'Table 10', status: 'Confirmed', total: 96000, advance: 40000, method: 'Bank Transfer', payStatus: 'Advance Paid', notes: 'Projector & microphone' },
      { id: 'BK-2026-105', name: 'Suresh Jayasinghe', phone: '+94 70 332 7788', type: 'Dining Reservation', date: '2026-12-28', time: '12:30 - 14:30', guests: 6, table: 'Table 04', status: 'Confirmed', total: 38000, advance: 0, method: '-', payStatus: 'Unpaid', notes: 'High chair required' },
      { id: 'BK-2026-106', name: 'Priyanka De Silva', phone: '+94 77 909 5566', type: 'Wedding Reception', date: '2026-12-30', time: '19:00 - 21:00', guests: 120, table: 'Grand Ballroom', status: 'Confirmed', total: 480000, advance: 200000, method: 'Bank Transfer', payStatus: 'Advance Paid', notes: 'Gold & white floral theme' },
      { id: 'BK-2026-107', name: 'Kavinda Rajapaksa', phone: '+94 71 664 2109', type: 'Dining Reservation', date: '2026-12-28', time: '19:00 - 21:00', guests: 2, table: 'Table 01', status: 'Cancelled', total: 14000, advance: 5000, method: 'Card', payStatus: 'Refunded', notes: 'Rescheduling next week' },
    ];

    const customers = [
      { id: 'C1', name: 'Mr. Rohan Wijesinghe', phone: '+94 77 412 8890', email: 'rohan.w@gmail.com', visits: 9, spend: 285000, events: '2 Anniversaries, 7 Dinings', vip: true, notes: 'Prefers Main Dining window tables & red wine.' },
      { id: 'C2', name: 'Dr. Amara Perera', phone: '+94 71 298 4412', email: 'amara.perera@medmail.lk', visits: 14, spend: 640000, events: '3 Family Gatherings', vip: true, notes: 'Allergic to shellfish. Always VIP Lounge.' },
      { id: 'C3', name: 'Dilshan Silva', phone: '+94 76 551 0932', email: 'dilshan.silva@outlook.com', visits: 4, spend: 210000, events: '1 Birthday Party', vip: false, notes: 'Requests live acoustic music.' },
      { id: 'C4', name: 'Nadeesha Fernando', phone: '+94 77 880 1122', email: 'nadeesha@ceyloncorp.lk', visits: 6, spend: 420000, events: '4 Corporate Lunches', vip: true, notes: 'Requires VAT invoice for every booking.' },
      { id: 'C5', name: 'Priyanka De Silva', phone: '+94 77 909 5566', email: 'priyanka.ds@yahoo.com', visits: 2, spend: 510000, events: '1 Wedding Reception', vip: true, notes: 'Coordinating with external florist.' },
    ];

    let selectedTableId = null;
    let activeCalendarDate = '2026-12-28';
    let calendarMode = 'month';
    let monthlyChartInstance = null;

    // ==================== HELPERS ====================
    const fmtLKR = (num) => 'LKR ' + Number(num || 0).toLocaleString('en-LK');

    function showToast(message, type = 'success') {
      const container = document.getElementById('toast-container');
      const colors = {
        success: 'bg-navy text-white border-l-4 border-gold',
        error: 'bg-rose-700 text-white border-l-4 border-rose-300',
        info: 'bg-blue-700 text-white border-l-4 border-blue-300',
      };
      const el = document.createElement('div');
      el.className = `${colors[type] || colors.success} px-4 py-3 rounded-xl shadow-xl text-xs sm:text-sm font-medium flex items-center gap-2.5 fade-in`;
      el.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-triangle-exclamation' : 'fa-circle-check text-gold'}"></i><span>${message}</span>`;
      container.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 3200);
    }

    function statusBadge(status) {
      const map = {
        'Confirmed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
        'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
        'Cancelled': 'bg-rose-50 text-rose-700 border-rose-200',
        'Fully Paid': 'bg-emerald-50 text-emerald-700 border-emerald-200',
        'Advance Paid': 'bg-blue-50 text-blue-700 border-blue-200',
        'Partially Paid': 'bg-amber-50 text-amber-700 border-amber-200',
        'Unpaid': 'bg-rose-50 text-rose-700 border-rose-200',
        'Refunded': 'bg-slate-100 text-slate-600 border-slate-200',
      };
      return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${map[status] || 'bg-slate-100 text-slate-600'}">${status}</span>`;
    }

    // ==================== NAVIGATION ====================
    const viewTitles = {
      dashboard: ['Executive Dashboard', 'Monday, December 28, 2026 • Real-time Overview'],
      floorplan: ['Floor Plan & Smart Allocation', 'Live visual table status & intelligent seating assignment'],
      calendar: ['Booking Calendar', 'Daily, Weekly & Monthly reservation timeline'],
      events: ['Events & Parties', 'Weddings, Birthdays, Corporate Functions & Gatherings'],
      customers: ['Customer Database (CRM)', 'Guest profiles, VIP status & reservation history'],
      payments: ['Advance Payments & Receipts', 'Track balances, methods & print official receipts'],
      settings: ['Capacity & Settings', 'Restaurant seating capacity & table availability'],
    };

    function switchView(view) {
      document.querySelectorAll('.view-section').forEach(s => s.classList.add('hidden'));
      document.getElementById(`view-${view}`).classList.remove('hidden');
      document.querySelectorAll('.sidebar-link').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === view);
      });
      document.getElementById('page-title').textContent = viewTitles[view][0];
      document.getElementById('page-subtitle').textContent = viewTitles[view][1];
      toggleSidebar(false);

      if (view === 'floorplan') renderFloorPlan();
      if (view === 'calendar') renderCalendar();
      if (view === 'events') renderEvents();
      if (view === 'customers') renderCustomers();
      if (view === 'payments') renderPayments();
      if (view === 'settings') renderSettings();
      if (view === 'dashboard') updateDashboard();
    }

    function toggleSidebar(open) {
      const sb = document.getElementById('sidebar');
      const bd = document.getElementById('sidebar-backdrop');
      if (open) {
        sb.classList.remove('-translate-x-full');
        bd.classList.remove('hidden');
      } else {
        sb.classList.add('-translate-x-full');
        bd.classList.add('hidden');
      }
    }

    // ==================== DASHBOARD ====================
    function updateDashboard() {
      const activeBookings = bookings.filter(b => b.status !== 'Cancelled');
      const confirmed = bookings.filter(b => b.status === 'Confirmed').length;
      const pending = bookings.filter(b => b.status === 'Pending').length;
      const cancelled = bookings.filter(b => b.status === 'Cancelled').length;
      const guestsToday = bookings.filter(b => b.date === '2026-12-28' && b.status !== 'Cancelled').reduce((sum, b) => sum + b.guests, 0);
      const availTables = tables.filter(t => t.status === 'available').length;
      const totalAdv = activeBookings.reduce((s, b) => s + b.advance, 0);
      const totalBal = activeBookings.reduce((s, b) => s + Math.max(0, b.total - b.advance), 0);

      document.getElementById('kpi-total-bookings').textContent = bookings.length;
      document.getElementById('kpi-booking-breakdown').innerHTML = `
        <span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">${confirmed} Confirmed</span>
        <span class="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">${pending} Pending</span>
        <span class="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700">${cancelled} Cancelled</span>
      `;
      document.getElementById('kpi-guests').textContent = guestsToday;
      document.getElementById('kpi-tables').innerHTML = `${availTables} <span class="text-lg font-semibold text-slate-400">/ ${tables.length}</span>`;
      document.getElementById('kpi-table-bar').style.width = `${Math.round((availTables / tables.length) * 100)}%`;
      document.getElementById('kpi-advance').textContent = fmtLKR(totalAdv);
      document.getElementById('kpi-balance').innerHTML = `Outstanding Balance: <span class="text-rose-600 font-bold">${fmtLKR(totalBal)}</span>`;

      renderDashboardHighlights();
      renderDashboardTable();
      initChart();
    }

    function renderDashboardHighlights() {
      const container = document.getElementById('dashboard-highlights');
      const items = bookings.filter(b => b.status !== 'Cancelled').slice(0, 4);
      container.innerHTML = items.map(b => `
        <div class="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-slate-50 transition flex items-start justify-between gap-2">
          <div class="min-w-0">
            <p class="text-sm font-bold text-navy truncate">${b.name}</p>
            <p class="text-xs text-slate-500 mt-0.5">${b.type} • ${b.guests} Guests</p>
            <p class="text-[11px] font-semibold text-gold-dark mt-1"><i class="fa-regular fa-clock mr-1"></i>${b.date} • ${b.time}</p>
          </div>
          ${statusBadge(b.status)}
        </div>
      `).join('');
    }

    function renderDashboardTable() {
      const q = (document.getElementById('dashboard-search').value || '').toLowerCase();
      const filtered = bookings.filter(b =>
        b.id.toLowerCase().includes(q) ||
        b.name.toLowerCase().includes(q) ||
        b.type.toLowerCase().includes(q) ||
        b.table.toLowerCase().includes(q)
      );
      document.getElementById('dashboard-bookings-body').innerHTML = filtered.map(b => `
        <tr class="hover:bg-slate-50/80 transition">
          <td class="px-5 py-3.5 font-mono text-xs font-bold text-navy">${b.id}</td>
          <td class="px-5 py-3.5">
            <p class="font-semibold text-navy">${b.name}</p>
            <p class="text-[11px] text-slate-400">${b.phone}</p>
          </td>
          <td class="px-5 py-3.5 text-slate-600">${b.type}</td>
          <td class="px-5 py-3.5">
            <p class="font-medium text-navy">${b.date}</p>
            <p class="text-[11px] text-slate-400">${b.time}</p>
          </td>
          <td class="px-5 py-3.5 font-bold text-navy">${b.guests}</td>
          <td class="px-5 py-3.5 font-medium text-slate-700">${b.table}</td>
          <td class="px-5 py-3.5">${statusBadge(b.status)}</td>
          <td class="px-5 py-3.5 text-right">
            <button onclick="openReceipt('${b.id}')" class="text-xs font-semibold text-navy hover:text-gold-dark transition px-2.5 py-1 rounded-lg border border-slate-200 hover:border-gold">
              <i class="fa-solid fa-receipt mr-1"></i>Receipt
            </button>
          </td>
        </tr>
      `).join('') || `<tr><td colspan="8" class="px-5 py-8 text-center text-slate-400">No bookings match your search.</td></tr>`;
    }

    function initChart() {
      const ctx = document.getElementById('monthlyBookingsChart');
      if (!ctx) return;
      if (monthlyChartInstance) monthlyChartInstance.destroy();
      monthlyChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          datasets: [
            {
              label: 'Dining Reservations',
              data: [140, 155, 178, 190, 165, 182, 210, 224, 195, 208, 240, 275],
              backgroundColor: '#0B192C',
              borderRadius: 6,
            },
            {
              label: 'Events & Parties',
              data: [14, 18, 22, 26, 19, 24, 28, 31, 25, 29, 34, 42],
              backgroundColor: '#D4AF37',
              borderRadius: 6,
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, font: { family: 'Inter', size: 12 } } }
          },
          scales: {
            x: { grid: { display: false } },
            y: { grid: { color: '#F1F5F9' }, beginAtZero: true }
          }
        }
      });
    }

    // ==================== FLOOR PLAN & SMART ALLOCATION ====================
    function tableColorClasses(status) {
      switch (status) {
        case 'available': return 'bg-emerald-50 border-emerald-400 text-emerald-900';
        case 'reserved': return 'bg-rose-50 border-rose-400 text-rose-900';
        case 'held': return 'bg-amber-50 border-amber-400 text-amber-900';
        case 'selected': return 'bg-blue-600 border-blue-700 text-white shadow-lg ring-4 ring-blue-200';
        default: return 'bg-slate-100 border-slate-300 text-slate-500';
      }
    }

    function renderFloorPlan() {
      const zones = ['Main Dining Hall', 'Terrace', 'VIP Lounge'];
      document.getElementById('floorplan-zones').innerHTML = zones.map(zone => {
        const zTables = tables.filter(t => t.zone === zone);
        return `
          <div class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col">
            <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <h4 class="font-bold text-navy text-sm flex items-center gap-2">
                <i class="fa-solid fa-location-dot text-gold-dark"></i>${zone}
              </h4>
              <span class="text-[11px] font-semibold text-slate-400">${zTables.length} Tables</span>
            </div>
            <div class="grid grid-cols-2 gap-3.5">
              ${zTables.map(t => `
                <button onclick="openTableModal('${t.id}')" class="table-node p-4 rounded-2xl border-2 text-left flex flex-col justify-between min-h-[104px] ${tableColorClasses(t.status)}">
                  <div class="flex items-center justify-between w-full">
                    <span class="font-extrabold text-sm">${t.name}</span>
                    <span class="text-[10px] font-bold uppercase opacity-80">${t.id}</span>
                  </div>
                  <div class="mt-3 flex items-center justify-between w-full">
                    <span class="text-xs font-semibold flex items-center gap-1"><i class="fa-solid fa-chair"></i>${t.chairs} Chairs</span>
                    <span class="text-[10px] font-bold capitalize px-2 py-0.5 rounded-full bg-white/40">${t.status}</span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    function runSmartAllocation() {
      const guests = parseInt(document.getElementById('alloc-guests').value, 10) || 1;
      const timeSlot = document.getElementById('alloc-time').value;
      const resBox = document.getElementById('alloc-result');

      // Reset previous 'selected' highlights back to 'available'
      tables.forEach(t => { if (t.status === 'selected') t.status = 'available'; });

      const available = tables.filter(t => t.status === 'available').sort((a, b) => a.chairs - b.chairs);
      const exactSingle = available.find(t => t.chairs >= guests);

      resBox.classList.remove('hidden');

      if (exactSingle) {
        exactSingle.status = 'selected';
        resBox.className = 'mt-4 p-4 rounded-xl border border-blue-200 bg-blue-50 text-blue-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3';
        resBox.innerHTML = `
          <div>
            <p class="font-bold"><i class="fa-solid fa-circle-check text-blue-600 mr-1.5"></i>Best Match Found: ${exactSingle.name} (${exactSingle.chairs} Chairs) in ${exactSingle.zone}</p>
            <p class="text-xs text-blue-700 mt-0.5">Smallest suitable table selected for <strong>${guests} guests</strong> during <strong>${timeSlot}</strong> to maximize capacity.</p>
          </div>
          <button onclick="openBookingModal('Dining Reservation', '${exactSingle.name}', ${guests})" class="px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 whitespace-nowrap">Book ${exactSingle.name}</button>
        `;
      } else {
        // Attempt multi-table combination
        let combo = [];
        let sum = 0;
        for (const t of [...available].reverse()) {
          if (sum < guests) {
            combo.push(t);
            sum += t.chairs;
          }
        }
        if (sum >= guests && combo.length > 1) {
          combo.forEach(t => t.status = 'selected');
          const names = combo.map(t => `${t.name} (${t.chairs})`).join(' + ');
          resBox.className = 'mt-4 p-4 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3';
          resBox.innerHTML = `
            <div>
              <p class="font-bold"><i class="fa-solid fa-layer-group text-amber-600 mr-1.5"></i>No Single Table — Combination Suggested</p>
              <p class="text-xs text-amber-800 mt-0.5">Combine <strong>${names}</strong> (Total: ${sum} seats) for <strong>${guests} guests</strong>.</p>
            </div>
            <button onclick="openBookingModal('Family Gathering', '${combo.map(c=>c.name).join(' + ')}', ${guests})" class="px-4 py-2 rounded-lg bg-amber-600 text-white text-xs font-bold hover:bg-amber-700 whitespace-nowrap">Reserve Combo</button>
          `;
        } else {
          resBox.className = 'mt-4 p-4 rounded-xl border border-rose-300 bg-rose-50 text-rose-900 text-sm flex items-center gap-3';
          resBox.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-rose-600 text-lg"></i><div><p class="font-bold">Insufficient Capacity for ${guests} Guests</p><p class="text-xs">Total available seats (${sum}) cannot accommodate this group during ${timeSlot}. Confirmation blocked to prevent overbooking.</p></div>`;
        }
      }
      renderFloorPlan();
    }

    function openTableModal(id) {
      selectedTableId = id;
      const t = tables.find(x => x.id === id);
      document.getElementById('tm-title').textContent = `${t.name} (${t.id})`;
      document.getElementById('tm-zone').textContent = t.zone;
      document.getElementById('tm-chairs').textContent = `${t.chairs} Chairs`;
      document.getElementById('tm-status').textContent = t.status.toUpperCase();
      document.getElementById('tm-status').className = 'font-bold px-2.5 py-0.5 rounded-full text-xs ' +
        (t.status === 'available' ? 'bg-emerald-100 text-emerald-700' :
         t.status === 'reserved' ? 'bg-rose-100 text-rose-700' :
         t.status === 'held' ? 'bg-amber-100 text-amber-700' :
         t.status === 'selected' ? 'bg-blue-100 text-blue-700' : 'bg-slate-200 text-slate-600');
      document.getElementById('table-modal').classList.replace('hidden', 'flex');
    }
    function closeTableModal() {
      document.getElementById('table-modal').classList.replace('flex', 'hidden');
    }
    function overrideTableStatus(newStatus) {
      const t = tables.find(x => x.id === selectedTableId);
      if (t) {
        t.status = newStatus;
        showToast(`${t.name} manually updated to ${newStatus.toUpperCase()}.`, 'info');
      }
      closeTableModal();
      renderFloorPlan();
      updateDashboard();
    }

    // ==================== CALENDAR ====================
    function setCalendarMode(mode) {
      calendarMode = mode;
      document.querySelectorAll('.cal-mode-btn').forEach(btn => {
        if (btn.dataset.calmode === mode) {
          btn.className = 'cal-mode-btn px-4 py-1.5 rounded-lg text-xs font-bold transition bg-navy text-white shadow';
        } else {
          btn.className = 'cal-mode-btn px-4 py-1.5 rounded-lg text-xs font-bold transition text-slate-600 hover:bg-slate-200';
        }
      });
      renderCalendar();
    }

    function selectCalendarDate(dateStr) {
      activeCalendarDate = dateStr;
      renderCalendar();
    }

    function renderCalendar() {
      const container = document.getElementById('calendar-grid-container');
      const dates = ['2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31'];

      if (calendarMode === 'day') {
        const dayBookings = bookings.filter(b => b.date === activeCalendarDate);
        container.innerHTML = `
          <div class="space-y-3">
            <h4 class="font-bold text-navy text-sm mb-3">Daily Schedule — ${activeCalendarDate}</h4>
            ${['12:30 - 14:30', '19:00 - 21:00', '20:30 - 22:30'].map(slot => {
              const slotBookings = dayBookings.filter(b => b.time === slot);
              return `
                <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-bold text-navy"><i class="fa-regular fa-clock text-gold-dark mr-1.5"></i>${slot}</span>
                    <span class="text-[11px] font-semibold text-slate-500">${slotBookings.length} booking(s)</span>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    ${slotBookings.length ? slotBookings.map(b => `
                      <span class="px-3 py-1 rounded-lg text-xs font-semibold border ${b.status === 'Confirmed' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : b.status === 'Pending' ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-rose-50 border-rose-200 text-rose-800'}">
                        ${b.name} (${b.guests} pax • ${b.table})
                      </span>
                    `).join('') : '<span class="text-xs text-slate-400">No reservations in this slot.</span>'}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else {
        const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const cells = calendarMode === 'week' ? dates.map(d => parseInt(d.split('-')[2], 10)) : Array.from({ length: 31 }, (_, i) => i + 1);
        container.innerHTML = `
          <div class="grid grid-cols-7 gap-2 text-center text-[11px] font-bold text-slate-400 uppercase mb-2">
            ${weekDays.map(d => `<div>${d}</div>`).join('')}
          </div>
          <div class="grid grid-cols-7 gap-2">
            ${calendarMode === 'month' ? '<div></div>' : ''}
            ${cells.map(day => {
              const dateStr = `2026-12-${String(day).padStart(2, '0')}`;
              const dayItems = bookings.filter(b => b.date === dateStr);
              const isSelected = dateStr === activeCalendarDate;
              return `
                <button onclick="selectCalendarDate('${dateStr}')" class="min-h-[76px] p-2 rounded-xl border text-left transition flex flex-col justify-between ${isSelected ? 'bg-navy text-white border-navy shadow-md' : 'bg-white border-slate-200 hover:border-gold hover:bg-gold/5'}">
                  <span class="text-xs font-bold ${isSelected ? 'text-gold' : 'text-navy'}">${day}</span>
                  <div class="flex flex-col gap-1 mt-1">
                    ${dayItems.slice(0, 2).map(b => `
                      <span class="text-[9px] font-bold truncate px-1.5 py-0.5 rounded ${b.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' : b.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'}">${b.name.split(' ')[0]}</span>
                    `).join('')}
                    ${dayItems.length > 2 ? `<span class="text-[9px] font-semibold opacity-75">+${dayItems.length - 2} more</span>` : ''}
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        `;
      }

      // Update Side Panel Details
      document.getElementById('cal-selected-date-title').textContent = activeCalendarDate;
      const list = bookings.filter(b => b.date === activeCalendarDate);
      document.getElementById('cal-day-details').innerHTML = list.length ? list.map(b => `
        <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
          <div class="flex items-center justify-between">
            <p class="font-bold text-navy text-sm">${b.name}</p>
            ${statusBadge(b.status)}
          </div>
          <p class="text-xs text-slate-600"><i class="fa-regular fa-clock text-gold-dark mr-1"></i>${b.time} • <strong>${b.guests} guests</strong></p>
          <p class="text-xs text-slate-600"><i class="fa-solid fa-chair text-slate-400 mr-1"></i>${b.table} • ${b.type}</p>
          <div class="pt-1 flex items-center justify-between text-[11px]">
            <span class="font-semibold text-slate-500">Payment: ${b.payStatus}</span>
            <button onclick="openReceipt('${b.id}')" class="font-bold text-navy hover:text-gold-dark">View Receipt</button>
          </div>
        </div>
      `).join('') : `<div class="text-center py-8 text-slate-400 text-xs">No bookings scheduled for ${activeCalendarDate}.</div>`;
    }

    // ==================== EVENTS ====================
    function renderEvents() {
      const events = bookings.filter(b => b.type !== 'Dining Reservation');
      document.getElementById('events-table-body').innerHTML = events.map(e => `
        <tr class="hover:bg-slate-50">
          <td class="px-5 py-4">
            <p class="font-bold text-navy">${e.type}</p>
            <p class="text-xs text-slate-500">${e.name} • ${e.phone}</p>
          </td>
          <td class="px-5 py-4 text-xs"><p class="font-semibold text-navy">${e.date}</p><p class="text-slate-400">${e.time}</p></td>
          <td class="px-5 py-4 font-bold text-navy">${e.guests}</td>
          <td class="px-5 py-4 text-xs font-semibold text-slate-700">${e.table}</td>
          <td class="px-5 py-4 text-xs text-slate-500 max-w-[180px]">${e.notes || '-'}</td>
          <td class="px-5 py-4 text-xs">
            <p class="font-bold text-emerald-700">${fmtLKR(e.advance)} paid</p>
            <p class="text-rose-600 font-semibold">${fmtLKR(Math.max(0, e.total - e.advance))} due</p>
          </td>
          <td class="px-5 py-4">${statusBadge(e.status)}</td>
        </tr>
      `).join('');
    }

    // ==================== CRM ====================
    function renderCustomers() {
      const q = (document.getElementById('crm-search').value || '').toLowerCase();
      const list = customers.filter(c => c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.email.toLowerCase().includes(q));
      document.getElementById('customers-table-body').innerHTML = list.map(c => `
        <tr class="hover:bg-slate-50 cursor-pointer" onclick="openCustomerModal('${c.id}')">
          <td class="px-5 py-4">
            <div class="flex items-center gap-2">
              <span class="font-bold text-navy">${c.name}</span>
              ${c.vip ? '<span class="px-2 py-0.5 rounded-full bg-gold/20 text-navy text-[10px] font-extrabold border border-gold/40">VIP</span>' : ''}
            </div>
          </td>
          <td class="px-5 py-4 text-xs text-slate-600"><p>${c.phone}</p><p class="text-slate-400">${c.email}</p></td>
          <td class="px-5 py-4 font-bold text-navy">${c.visits}</td>
          <td class="px-5 py-4 font-bold text-emerald-700">${fmtLKR(c.spend)}</td>
          <td class="px-5 py-4 text-xs text-slate-600">${c.events}</td>
          <td class="px-5 py-4 text-xs text-slate-500 max-w-[180px] truncate">${c.notes}</td>
          <td class="px-5 py-4 text-right"><button class="text-xs font-bold text-navy hover:text-gold-dark">View →</button></td>
        </tr>
      `).join('');
    }

    function openCustomerModal(id) {
      const c = customers.find(x => x.id === id);
      document.getElementById('cm-header').innerHTML = `<h3 class="font-bold text-base">${c.name}</h3><p class="text-xs text-gold">${c.vip ? 'VIP Guest' : 'Regular Guest'} • ${c.visits} Total Visits</p>`;
      document.getElementById('cm-body').innerHTML = `
        <div class="grid grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50"><p class="text-slate-400">Phone</p><p class="font-bold text-navy mt-0.5">${c.phone}</p></div>
          <div class="p-3 rounded-xl bg-slate-50"><p class="text-slate-400">Total Spend</p><p class="font-bold text-emerald-700 mt-0.5">${fmtLKR(c.spend)}</p></div>
        </div>
        <div>
          <p class="text-xs font-bold text-navy mb-1">Guest Preferences &amp; Notes</p>
          <p class="text-xs text-slate-600 p-3 rounded-xl bg-gold/10 border border-gold/25">${c.notes}</p>
        </div>
        <div>
          <p class="text-xs font-bold text-navy mb-2">Previous Events</p>
          <p class="text-xs text-slate-600">${c.events}</p>
        </div>
      `;
      document.getElementById('customer-modal').classList.replace('hidden', 'flex');
    }
    function closeCustomerModal() {
      document.getElementById('customer-modal').classList.replace('flex', 'hidden');
    }

    // ==================== PAYMENTS & RECEIPTS ====================
    function renderPayments() {
      document.getElementById('payments-table-body').innerHTML = bookings.map(b => {
        const bal = Math.max(0, b.total - b.advance);
        return `
          <tr class="hover:bg-slate-50">
            <td class="px-5 py-4 font-mono text-xs font-bold text-navy">${b.id}</td>
            <td class="px-5 py-4 font-semibold text-navy">${b.name}</td>
            <td class="px-5 py-4 font-semibold text-slate-700">${fmtLKR(b.total)}</td>
            <td class="px-5 py-4 font-bold text-emerald-700">${fmtLKR(b.advance)}</td>
            <td class="px-5 py-4 font-bold ${bal > 0 ? 'text-rose-600' : 'text-slate-400'}">${fmtLKR(bal)}</td>
            <td class="px-5 py-4 text-xs text-slate-600"><p>${b.method}</p><p class="text-slate-400">${b.date}</p></td>
            <td class="px-5 py-4">${statusBadge(b.payStatus)}</td>
            <td class="px-5 py-4 text-right">
              <button onclick="openReceipt('${b.id}')" class="px-3 py-1.5 rounded-lg bg-navy text-white text-xs font-bold hover:bg-navy-light transition">
                <i class="fa-solid fa-print mr-1"></i>View / Print
              </button>
            </td>
          </tr>
        `;
      }).join('');
    }

    function openReceipt(bookingId) {
      const b = bookings.find(x => x.id === bookingId);
      if (!b) return;
      const bal = Math.max(0, b.total - b.advance);
      document.getElementById('receipt-content').innerHTML = `
        <div class="flex justify-between"><span class="text-slate-500">Booking ID</span><span class="font-mono font-bold text-navy">${b.id}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Guest Name</span><span class="font-semibold text-navy">${b.name}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Event / Type</span><span class="font-semibold text-navy">${b.type}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Date &amp; Time</span><span class="font-semibold text-navy">${b.date} (${b.time})</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Table / Area</span><span class="font-semibold text-navy">${b.table}</span></div>
        <div class="border-t border-slate-100 my-2 pt-2 flex justify-between"><span class="text-slate-500">Total Amount</span><span class="font-bold text-navy">${fmtLKR(b.total)}</span></div>
        <div class="flex justify-between"><span class="text-slate-500">Advance Paid</span><span class="font-bold text-emerald-700">${fmtLKR(b.advance)}</span></div>
        <div class="flex justify-between text-base"><span class="font-bold text-navy">Remaining Balance</span><span class="font-extrabold text-rose-600">${fmtLKR(bal)}</span></div>
        <div class="flex justify-between items-center pt-1"><span class="text-slate-500">Payment Status</span>${statusBadge(b.payStatus)}</div>
      `;
      document.getElementById('receipt-modal').classList.replace('hidden', 'flex');
    }
    function closeReceiptModal() {
      document.getElementById('receipt-modal').classList.replace('flex', 'hidden');
    }

    // ==================== SETTINGS & CAPACITY ====================
    function renderSettings() {
      const totalSeats = tables.reduce((s, t) => s + t.chairs, 0);
      const reservedSeats = tables.filter(t => ['reserved', 'held'].includes(t.status)).reduce((s, t) => s + t.chairs, 0);
      const availSeats = tables.filter(t => t.status === 'available').reduce((s, t) => s + t.chairs, 0);
      const util = Math.round((reservedSeats / totalSeats) * 100);

      document.getElementById('cap-total').textContent = `${totalSeats} Seats`;
      document.getElementById('cap-reserved').textContent = `${reservedSeats} Seats`;
      document.getElementById('cap-available').textContent = `${availSeats} Seats`;
      document.getElementById('cap-util-text').textContent = `Utilization: ${util}%`;
      document.getElementById('cap-util-badge').textContent = `${util}% Occupied`;
      document.getElementById('cap-util-bar').style.width = `${util}%`;

      document.getElementById('settings-tables-body').innerHTML = tables.map(t => `
        <tr class="hover:bg-slate-50">
          <td class="px-5 py-3.5 font-bold text-navy">${t.name}</td>
          <td class="px-5 py-3.5 text-slate-600">${t.zone}</td>
          <td class="px-5 py-3.5 font-semibold text-navy">${t.chairs} Chairs</td>
          <td class="px-5 py-3.5"><span class="text-xs font-bold capitalize px-2.5 py-0.5 rounded-full ${t.status === 'available' ? 'bg-emerald-50 text-emerald-700' : t.status === 'unavailable' ? 'bg-slate-100 text-slate-600' : 'bg-rose-50 text-rose-700'}">${t.status}</span></td>
          <td class="px-5 py-3.5 text-right">
            <button onclick="toggleTableAvail('${t.id}')" class="text-xs font-bold px-3 py-1.5 rounded-lg border transition ${t.status === 'unavailable' ? 'border-emerald-300 text-emerald-700 hover:bg-emerald-50' : 'border-slate-300 text-slate-600 hover:bg-slate-100'}">
              ${t.status === 'unavailable' ? 'Mark Available' : 'Set Unavailable'}
            </button>
          </td>
        </tr>
      `).join('');
    }

    function toggleTableAvail(id) {
      const t = tables.find(x => x.id === id);
      if (t) {
        t.status = t.status === 'unavailable' ? 'available' : 'unavailable';
        showToast(`${t.name} is now ${t.status}.`, 'info');
        renderSettings();
        updateDashboard();
      }
    }

    // ==================== QUICK BOOKING MODAL ====================
    let presetTable = null;
    function openBookingModal(type = 'Dining Reservation', tableName = null, guests = 4) {
      document.getElementById('bk-type').value = type;
      document.getElementById('bk-guests').value = guests;
      presetTable = tableName;
      document.getElementById('booking-modal').classList.replace('hidden', 'flex');
    }
    function closeBookingModal() {
      document.getElementById('booking-modal').classList.replace('flex', 'hidden');
    }

    function submitBooking(e) {
      e.preventDefault();
      const name = document.getElementById('bk-name').value.trim();
      const phone = document.getElementById('bk-phone').value.trim();
      const type = document.getElementById('bk-type').value;
      const guests = parseInt(document.getElementById('bk-guests').value, 10);
      const date = document.getElementById('bk-date').value;
      const time = document.getElementById('bk-time').value;
      const total = parseInt(document.getElementById('bk-total').value, 10) || 0;
      const advance = parseInt(document.getElementById('bk-advance').value, 10) || 0;
      const notes = document.getElementById('bk-notes').value.trim();

      let assignedTable = presetTable;
      if (!assignedTable) {
        const match = tables.filter(t => t.status === 'available').sort((a, b) => a.chairs - b.chairs).find(t => t.chairs >= guests);
        assignedTable = match ? match.name : 'Event Hall / Combo';
        if (match) match.status = 'reserved';
      }

      const newId = `BK-2026-${101 + bookings.length}`;
      const payStatus = advance >= total && total > 0 ? 'Fully Paid' : advance > 0 ? 'Advance Paid' : 'Unpaid';

      bookings.unshift({
        id: newId, name, phone, type, date, time, guests,
        table: assignedTable, status: 'Confirmed', total, advance,
        method: advance > 0 ? 'Cash / Card' : '-', payStatus, notes
      });

      presetTable = null;
      e.target.reset();
      closeBookingModal();
      updateDashboard();
      renderFloorPlan();
      showToast(`Booking ${newId} confirmed & allocated to ${assignedTable}!`, 'success');
    }

    // ==================== INITIALIZE ====================
    window.addEventListener('DOMContentLoaded', () => {
      updateDashboard();
      renderFloorPlan();
      renderCalendar();
    });