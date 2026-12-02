import { useState, useMemo, FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  Search,
  Trash2,
  ExternalLink,
  X,
} from "lucide-react";
import {
  PROVIDERS,
  CATEGORY_LABELS,
  ProviderCategory,
  validateReferenceNumber,
  formatPKR,
} from "../utils/providers";
import {
  TrackedBill,
  TrackedBillStatus,
  computeTrackedSummary,
  filterTrackedBills,
} from "../utils/billStorage";
import { CategoryIcon } from "./CategoryIcon";

interface TrackedBillsViewProps {
  bills: TrackedBill[];
  onTogglePaid: (id: string) => void;
  onDeleteBill: (id: string) => void;
  onAddBill: (bill: TrackedBill) => void;
  onOpenInChecker: (providerId: string, referenceNumber: string) => void;
}

const STATUS_TABS: Array<{ id: TrackedBillStatus | "all"; label: string }> = [
  { id: "all", label: "All Bills" },
  { id: "unpaid", label: "Unpaid" },
  { id: "overdue", label: "Overdue" },
  { id: "paid", label: "Paid" },
];

export function TrackedBillsView({
  bills,
  onTogglePaid,
  onDeleteBill,
  onAddBill,
  onOpenInChecker,
}: TrackedBillsViewProps) {
  const [statusFilter, setStatusFilter] = useState<TrackedBillStatus | "all">(
    "all",
  );
  const [categoryFilter, setCategoryFilter] = useState<
    ProviderCategory | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // Add Bill form state (amount + due date come from the visitor's own
  // bill — the tracker never invents them).
  const [nickname, setNickname] = useState("");
  const [providerId, setProviderId] = useState("lesco");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [dueDateInput, setDueDateInput] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const summary = useMemo(() => computeTrackedSummary(bills), [bills]);
  const filteredBills = useMemo(
    () => filterTrackedBills(bills, categoryFilter, statusFilter, searchQuery),
    [bills, categoryFilter, statusFilter, searchQuery],
  );

  const selectedProvider = useMemo(
    () => PROVIDERS.find((p) => p.id === providerId) || PROVIDERS[0],
    [providerId],
  );

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = nickname.trim();
    if (!trimmedName) {
      setFormError(
        "Please enter a label for this bill (e.g. Home Electricity).",
      );
      return;
    }
    const validation = validateReferenceNumber(
      selectedProvider,
      referenceNumber,
    );
    if (!validation.valid) {
      setFormError(validation.error || "Invalid reference number.");
      return;
    }

    const amount = Number(amountInput.replace(/,/g, ""));
    if (!Number.isFinite(amount) || amount <= 0) {
      setFormError("Please enter the bill amount in rupees from your bill.");
      return;
    }
    if (!dueDateInput) {
      setFormError("Please enter the due date printed on your bill.");
      return;
    }

    onAddBill({
      id: `trk-${selectedProvider.id}-${validation.cleaned}-${Date.now()}`,
      nickname: trimmedName,
      providerId: selectedProvider.id,
      providerName: selectedProvider.name,
      category: selectedProvider.category,
      referenceNumber: validation.cleaned,
      amount: Math.round(amount),
      dueDate: dueDateInput,
      status: "unpaid",
      autoRemindDays: 3,
    });

    setNickname("");
    setReferenceNumber("");
    setAmountInput("");
    setDueDateInput("");
    setFormError(null);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-8">
      {/* Viewing Area */}
      <section className="pt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-ink-2">
            Household &amp; Cellular Tracker · Saved Locally on Device
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-ink">
            My Tracked Bills
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="min-h-[56px] px-5 py-3 rounded-full bg-oneui hover:bg-oneui-dark text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-[0_10px_22px_-10px_var(--blue)] transition-colors whitespace-nowrap shrink-0"
        >
          {showAddForm ? (
            <X className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          <span>{showAddForm ? "Close Form" : "Add New Bill"}</span>
        </button>
      </section>

      {/* 4-Column Summary KPI Strip */}
      <section
        aria-label="Monthly billing summary"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-5 space-y-1">
          <div className="text-xs font-medium text-ink-2">Total Unpaid Due</div>
          <div className="text-2xl font-bold font-mono-tabular text-ink">
            {formatPKR(summary.totalUnpaidAmount)}
          </div>
          <div className="text-xs text-oneui-amber font-medium tabular-nums">
            {summary.unpaidCount} {summary.unpaidCount === 1 ? "bill" : "bills"}{" "}
            pending
          </div>
        </div>

        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-5 space-y-1">
          <div className="text-xs font-medium text-ink-2">Paid This Cycle</div>
          <div className="text-2xl font-bold font-mono-tabular text-oneui-green">
            {formatPKR(summary.totalPaidAmount)}
          </div>
          <div className="text-xs text-ink-2 font-medium tabular-nums">
            {summary.paidCount} {summary.paidCount === 1 ? "bill" : "bills"}{" "}
            settled
          </div>
        </div>

        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-5 space-y-1">
          <div className="text-xs font-medium text-ink-2">Overdue Alerts</div>
          <div className="text-2xl font-bold font-mono-tabular text-oneui-red">
            {summary.overdueCount}
          </div>
          <div className="text-xs text-ink-2 font-medium">
            Needs immediate payment
          </div>
        </div>

        <div className="bg-surface rounded-3xl border border-line shadow-oneui p-5 space-y-1">
          <div className="text-xs font-medium text-ink-2">Tracked Accounts</div>
          <div className="text-2xl font-bold font-mono-tabular text-oneui">
            {summary.totalTracked}
          </div>
          <div className="text-xs text-ink-2 font-medium">
            Utility &amp; cellular lines
          </div>
        </div>
      </section>

      {/* Add New Bill Drawer / Card */}
      {showAddForm && (
        <section
          aria-label="Add a new tracked bill"
          className="bg-surface rounded-3xl border border-oneui/40 shadow-oneui p-6 space-y-5"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold tracking-tight">
              Add Utility or Cellular Account
            </h2>
          </div>

          <form
            onSubmit={handleAddSubmit}
            noValidate
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-nickname"
                className="block text-sm font-semibold"
              >
                Account Label
              </label>
              <input
                id="add-bill-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="e.g. Parents House LESCO"
                className="w-full min-h-[48px] px-4 rounded-2xl bg-surface-2 border-2 border-transparent text-sm focus:outline-none focus:border-oneui focus:bg-surface"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-provider"
                className="block text-sm font-semibold"
              >
                Provider
              </label>
              <select
                id="add-bill-provider"
                value={providerId}
                onChange={(e) => {
                  setProviderId(e.target.value);
                  setFormError(null);
                }}
                className="w-full min-h-[48px] px-4 rounded-2xl bg-surface-2 border-2 border-transparent text-sm focus:outline-none focus:border-oneui focus:bg-surface"
              >
                {PROVIDERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {CATEGORY_LABELS[p.category]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-ref"
                className="block text-sm font-semibold"
              >
                {selectedProvider.idLabel}
              </label>
              <input
                id="add-bill-ref"
                type="text"
                inputMode="numeric"
                value={referenceNumber}
                onChange={(e) => {
                  setReferenceNumber(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder={
                  selectedProvider.expectedDigits.length === 1
                    ? `${selectedProvider.expectedDigits[0]} digits`
                    : "Your consumer / account number"
                }
                className="w-full min-h-[48px] px-4 rounded-2xl bg-surface-2 border-2 border-transparent font-mono-tabular text-sm focus:outline-none focus:border-oneui focus:bg-surface"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-amount"
                className="block text-sm font-semibold"
              >
                Amount (Rs)
              </label>
              <input
                id="add-bill-amount"
                type="text"
                inputMode="numeric"
                value={amountInput}
                onChange={(e) => {
                  setAmountInput(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="From your latest bill"
                className="w-full min-h-[48px] px-4 rounded-2xl bg-surface-2 border-2 border-transparent font-mono-tabular text-sm focus:outline-none focus:border-oneui focus:bg-surface"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-due-date"
                className="block text-sm font-semibold"
              >
                Due Date
              </label>
              <input
                id="add-bill-due-date"
                type="date"
                value={dueDateInput}
                onChange={(e) => {
                  setDueDateInput(e.target.value);
                  if (formError) setFormError(null);
                }}
                className="w-full min-h-[48px] px-4 rounded-2xl bg-surface-2 border-2 border-transparent text-sm focus:outline-none focus:border-oneui focus:bg-surface"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="md:col-span-3 text-xs font-semibold text-oneui-red flex items-center gap-1.5"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </p>
            )}

            <div className="md:col-span-3 flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="min-h-[44px] px-5 rounded-full bg-surface-2 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] px-6 rounded-full bg-oneui hover:bg-oneui-dark text-white text-sm font-semibold"
              >
                Save Account
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filter & Search Toolbar + Bill List */}
      <section className="bg-surface rounded-3xl border border-line shadow-oneui p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Status Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter bills by payment status"
            className="flex items-center gap-1.5 p-1 rounded-full bg-surface-2 overflow-x-auto"
          >
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-surface text-oneui shadow-oneui"
                      : "text-ink-2 hover:text-ink "
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <label htmlFor="tracked-search" className="sr-only">
                Search tracked bills
              </label>
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-ink-3 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="tracked-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search label or ref..."
                className="w-full sm:w-56 min-h-[52px] pl-10 pr-4 rounded-full bg-surface-2 border-2 border-transparent text-sm shadow-oneui focus:outline-none focus:border-oneui focus:bg-surface"
              />
            </div>

            <div>
              <label htmlFor="tracked-category-select" className="sr-only">
                Filter by category
              </label>
              <select
                id="tracked-category-select"
                value={categoryFilter}
                onChange={(e) =>
                  setCategoryFilter(e.target.value as ProviderCategory | "all")
                }
                className="w-full sm:w-auto min-h-[44px] px-4 rounded-2xl bg-surface-2 border-2 border-transparent text-sm font-medium focus:outline-none focus:border-oneui focus:bg-surface"
              >
                <option value="all">All Categories</option>
                <option value="electricity">Electricity</option>
                <option value="gas">Gas</option>
                <option value="water">Water</option>
                <option value="internet">Internet</option>
                <option value="cellular">Cellular</option>
                <option value="other">Other Services</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bills List */}
        {filteredBills.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-base font-semibold text-ink-2">
              No tracked bills match your filter
            </p>
            <p className="text-sm text-ink-3">
              Clear your search filter or add a new utility or cellular account
              to track monthly due dates.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatusFilter("all");
                setCategoryFilter("all");
                setSearchQuery("");
              }}
              className="min-h-[44px] px-5 rounded-full bg-surface-2 text-sm font-semibold text-oneui"
            >
              Show All Bills
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-line" data-testid="tracked-bills-list">
            {filteredBills.map((bill) => (
              <li
                key={bill.id}
                className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <CategoryIcon category={bill.category} />
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-base font-bold text-ink truncate">
                        {bill.nickname}
                      </span>
                      <span className="text-xs font-medium text-ink-3">
                        · {bill.providerName}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-2">
                      <span className="font-mono-tabular">
                        {bill.referenceNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Due {bill.dueDate}</span>
                      <span aria-hidden="true">·</span>
                      {bill.status === "paid" && (
                        <span className="inline-flex items-center gap-1 font-semibold text-oneui-green">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Paid</span>
                        </span>
                      )}
                      {bill.status === "unpaid" && (
                        <span className="inline-flex items-center gap-1 font-semibold text-oneui-amber">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Unpaid</span>
                        </span>
                      )}
                      {bill.status === "overdue" && (
                        <span className="inline-flex items-center gap-1 font-semibold text-oneui-red">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>Overdue</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 shrink-0">
                  <div className="text-lg font-bold font-mono-tabular text-ink mr-2">
                    {formatPKR(bill.amount)}
                  </div>

                  <button
                    type="button"
                    onClick={() => onTogglePaid(bill.id)}
                    aria-label={
                      bill.status === "paid"
                        ? `Mark ${bill.nickname} as unpaid`
                        : `Mark ${bill.nickname} as paid`
                    }
                    className={`min-h-[44px] px-4 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      bill.status === "paid"
                        ? "bg-surface-2 text-ink-2 hover:bg-surface-3"
                        : "bg-oneui text-white hover:bg-oneui-dark"
                    }`}
                  >
                    {bill.status === "paid" ? "Mark Unpaid" : "Mark Paid"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenInChecker(bill.providerId, bill.referenceNumber)
                    }
                    aria-label={`View duplicate bill for ${bill.nickname}`}
                    className="min-h-[44px] px-3.5 rounded-full bg-surface-2 hover:bg-surface-3 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Bill</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteBill(bill.id)}
                    aria-label={`Remove ${bill.nickname}`}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full bg-surface-2 text-ink-2 hover:text-oneui-red hover:bg-oneui-red-soft transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
