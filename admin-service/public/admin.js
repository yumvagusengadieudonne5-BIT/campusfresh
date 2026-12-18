"use strict";

(() => {
  const state = { tab: "Orders", orders: [], customers: [], summary: null };
  const body = document.querySelector("#table-body");
  const head = document.querySelector("#table-head");
  const notice = document.querySelector("#notice");
  const search = document.querySelector("#search");
  const money = value => Number(value || 0).toLocaleString("en-US");
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));

  async function api(path, options = {}) {
    const response = await fetch(path, {
      credentials: "same-origin",
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
    const result = response.status === 204 ? {} : await response.json();
    if (response.status === 401) {
      window.location.assign("/login");
      throw new Error("Your session expired. Sign in again.");
    }
    if (!response.ok) throw new Error(result.error || "The request could not be completed.");
    return result;
  }

  function showNotice(message, isError = false) {
    notice.textContent = message;
    notice.classList.toggle("error", isError);
  }

  function statusBadge(status) {
    const tone = ["Delivered", "Ready", "Paid"].includes(status) ? "done" :
      ["Scheduled", "At pickup", "Pending"].includes(status) ? "waiting" : "";
    return `<span class="badge ${tone}">${escapeHtml(status || "—")}</span>`;
  }

  function action(label, attributes, danger = false) {
    return `<button type="button" class="action-button${danger ? " danger" : ""}" ${attributes}>${label}</button>`;
  }

  function matchingRows(rows) {
    const query = search.value.trim().toLocaleLowerCase();
    return query ? rows.filter(row => Object.values(row).some(value => String(value ?? "").toLocaleLowerCase().includes(query))) : rows;
  }

  function renderMetrics() {
    const summary = state.summary || { total: 0, inProgress: 0, collected: 0, pending: 0 };
    document.querySelector("#metric-total").textContent = String(summary.total);
    document.querySelector("#metric-progress").textContent = String(summary.inProgress);
    document.querySelector("#metric-collected").textContent = `RWF ${money(summary.collected)}`;
    document.querySelector("#metric-pending").textContent = String(summary.pending);
  }

  function renderTable() {
    const rows = matchingRows(state.tab === "Customers" ? state.customers : state.orders);
    const definitions = state.tab === "Orders"
      ? [["Order ID", "id"], ["Customer", "customer"], ["Service", "service"], ["Total (RWF)", "total"], ["Payment", "payment"], ["Status", "status"], ["Action", "action"]]
      : state.tab === "Customers"
        ? [["Customer", "customer"], ["Phone", "phone"], ["Latest order", "latestOrderId"], ["Service", "service"], ["Status", "status"], ["Location", "location"], ["Action", "action"]]
        : [["Order ID", "id"], ["Customer", "customer"], ["Total (RWF)", "total"], ["Payment", "payment"], ["Status", "status"], ["Service", "service"], ["Action", "action"]];
    document.querySelector("#table-title").textContent = state.tab;
    document.querySelector("#table-description").textContent = state.tab === "Orders"
      ? "Recent bookings and their current status."
      : state.tab === "Customers"
        ? "Customers are linked to their orders and payments."
        : "Confirm received payments or reset a payment to Pending.";
    head.innerHTML = `<tr>${definitions.map(([label]) => `<th>${label}</th>`).join("")}</tr>`;
    if (!rows.length) {
      body.innerHTML = `<tr><td class="empty" colspan="${definitions.length}">${search.value ? "No matching records." : "No records yet."}</td></tr>`;
      return;
    }
    body.innerHTML = rows.map(row => {
      if (state.tab === "Customers") {
        return `<tr>
          <td>${escapeHtml(row.customer)}</td><td>${escapeHtml(row.phone)}</td><td>${escapeHtml(row.latestOrderId || "—")}</td>
          <td>${escapeHtml(row.service || "—")}</td><td>${statusBadge(row.status)}</td><td>${escapeHtml(row.location || "—")}</td>
          <td>${action("Delete customer", `data-delete-customer="${escapeHtml(row.id)}"`, true)}</td>
        </tr>`;
      }
      const orderCells = state.tab === "Orders"
        ? `<td>${escapeHtml(row.id)}</td><td>${escapeHtml(row.customer)}</td><td>${escapeHtml(row.service)}</td><td>RWF ${money(row.total)}</td><td>${statusBadge(row.payment)}</td><td>${statusBadge(row.status)}</td>`
        : `<td>${escapeHtml(row.id)}</td><td>${escapeHtml(row.customer)}</td><td>RWF ${money(row.total)}</td><td>${statusBadge(row.payment)}</td><td>${statusBadge(row.status)}</td><td>${escapeHtml(row.service)}</td>`;
      const nextStatus = { Scheduled: "Collection", Collection: "Washing", Washing: "Drying", Drying: "Ready", Ready: "Delivered" }[row.status];
      const progressButton = state.tab === "Orders" && nextStatus
        ? action(`Mark ${nextStatus.toLowerCase()}`, `data-progress="${escapeHtml(row.id)}" data-next-status="${nextStatus}`)
        : "";
      const paymentButton = state.tab === "Payments"
        ? row.payment === "Pending" || row.payment === "At pickup"
          ? action("Mark paid", `data-payment-status="Paid" data-payment-order="${escapeHtml(row.id)}"`)
          : action("Reset payment", `data-payment-status="Pending" data-payment-order="${escapeHtml(row.id)}"`)
        : "";
      const deleteButton = state.tab === "Orders" ? action("Delete", `data-delete-order="${escapeHtml(row.id)}"`, true) : "";
      return `<tr>${orderCells}<td><div class="actions">${progressButton}${paymentButton}${deleteButton}</div></td></tr>`;
    }).join("");
  }

  async function refresh() {
    try {
      const [orders, customers, summary] = await Promise.all([
        api("/api/admin/orders"),
        api("/api/admin/customers"),
        api("/api/admin/summary")
      ]);
      state.orders = orders.orders;
      state.customers = customers.customers;
      state.summary = summary.summary;
      renderMetrics();
      renderTable();
      showNotice("");
    } catch (error) {
      showNotice(error.message, true);
    }
  }

  document.addEventListener("click", async event => {
    const tab = event.target.closest("[data-tab]");
    if (tab) {
      state.tab = tab.dataset.tab;
      document.querySelectorAll("[data-tab]").forEach(button => button.classList.toggle("active", button === tab));
      renderTable();
      return;
    }
    const progress = event.target.closest("[data-progress]");
    if (progress) {
      const status = progress.dataset.nextStatus;
      if (!window.confirm(`Move ${progress.dataset.progress} to ${status}?`)) return;
      try {
        await api(`/api/admin/orders/${encodeURIComponent(progress.dataset.progress)}/status`, {
          method: "PATCH",
          body: JSON.stringify({ status: progress.dataset.nextStatus })
        });
        await refresh();
        showNotice("Order status updated.");
      } catch (error) {
        showNotice(error.message, true);
      }
      return;
    }
    const deleteOrder = event.target.closest("[data-delete-order]");
    if (deleteOrder) {
      if (!window.confirm(`Delete order ${deleteOrder.dataset.deleteOrder} and its payment information? This cannot be undone.`)) return;
      try {
        await api(`/api/admin/orders/${encodeURIComponent(deleteOrder.dataset.deleteOrder)}`, { method: "DELETE" });
        await refresh();
        showNotice("Order deleted.");
      } catch (error) {
        showNotice(error.message, true);
      }
      return;
    }
    const deleteCustomer = event.target.closest("[data-delete-customer]");
    if (deleteCustomer) {
      const customer = state.customers.find(item => item.id === deleteCustomer.dataset.deleteCustomer);
      if (!window.confirm(`Delete ${customer?.customer || "this customer"}, all linked orders, and their payment information? This cannot be undone.`)) return;
      try {
        await api(`/api/admin/customers/${encodeURIComponent(deleteCustomer.dataset.deleteCustomer)}`, { method: "DELETE" });
        await refresh();
        showNotice("Customer and related records deleted.");
      } catch (error) {
        showNotice(error.message, true);
      }
      return;
    }
    const paymentUpdate = event.target.closest("[data-payment-order]");
    if (paymentUpdate) {
      const orderId = paymentUpdate.dataset.paymentOrder;
      const status = paymentUpdate.dataset.paymentStatus;
      const message = status === "Paid"
        ? `Confirm payment was received for ${orderId}?`
        : `Reset payment for ${orderId} to Pending?`;
      if (!window.confirm(message)) return;
      try {
        await api(`/api/admin/orders/${encodeURIComponent(orderId)}/payment`, {
          method: "PATCH",
          body: JSON.stringify({ status })
        });
        await refresh();
        state.tab = "Payments";
        document.querySelectorAll("[data-tab]").forEach(button => button.classList.toggle("active", button.dataset.tab === state.tab));
        renderTable();
        showNotice(status === "Paid" ? "Payment marked as received." : "Payment reset to Pending.");
      } catch (error) {
        showNotice(error.message, true);
      }
    }
  });
  search.addEventListener("input", renderTable);
  refresh();
})();
