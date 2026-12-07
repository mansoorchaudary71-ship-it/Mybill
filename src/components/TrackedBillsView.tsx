import { useState, useMemo, FormEvent } from "react";
import {
  AlertTriangle,
  Plus,
  Search,
  Trash2,
  ExternalLink,
  X,
} from "lucide-react";
import {
  PROVIDERS,
  validateReferenceNumber,
  formatPKR,
} from "../utils/providers";
import {
  TrackedBill,
  computeTrackedSummary,
  filterTrackedBills,
} from "../utils/billStorage";
import { daysUntilDue, dueDateLabel } from "../utils/dueDate";
import { CategoryIcon } from "./CategoryIcon";

interface TrackedBillsViewProps {
  bills: TrackedBill[];
  onDeleteBill: (id: string) => void;
  onAddBill: (bill: TrackedBill) => void;
  onOpenInChecker: (providerId: string, referenceNumber: string) => void;
}

export function TrackedBillsView({
  bills,
  onDeleteBill,
  onAddBill,
  onOpenInChecker,
}: TrackedBillsViewProps) {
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
    () =>
      filterTrackedBills(bills, "all", searchQuery).filter(
        // Saved bills from before the site became electricity-only may
        // name a company that no longer exists — never render those.
        (bill) => PROVIDERS.some((p) => p.id === bill.providerId),
      ),
    [bills, searchQuery],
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
            Electricity Bill Tracker · Saved Locally on Device
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.01em] text-ink">
            My Tracked Bills
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="min-h-[42px] px-5 py-2 rounded-full bg-oneui hover:bg-oneui-dark text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          {showAddForm ? (
            <X className="w-4 h-4" />
          ) : (
            <Plus className="w-4 h-4" />
          )}
          <span>{showAddForm ? "Close Form" : "Add New Bill"}</span>
        </button>
      </section>

      {/* Summary — counts and totals only; no payment status. */}
      <section
        aria-label="Monthly billing summary"
        className="grid grid-cols-2 gap-4"
      >
        <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-5 space-y-1">
          <div className="text-xs font-medium text-ink-2">Tracked Accounts</div>
          <div className="text-2xl font-semibold font-mono-tabular text-oneui-text">
            {summary.totalTracked}
          </div>
          <div className="text-xs text-ink-2 font-medium">
            Electricity accounts
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-5 space-y-1">
          <div className="text-xs font-medium text-ink-2">Total Amount</div>
          <div className="text-2xl font-semibold font-mono-tabular text-ink">
            {formatPKR(summary.totalAmount)}
          </div>
          <div className="text-xs text-ink-2 font-medium">
            Sum of tracked bills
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
            <h2 className="text-lg font-semibold tracking-[-0.01em]">
              Add Electricity Account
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
                className="block text-sm font-medium"
              >
                Account Label
              </label>
              <input
                id="add-bill-nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="e.g. Parents House LESCO"
                className="input-gradient w-full min-h-[48px] px-4 rounded-2xl text-sm focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-provider"
                className="block text-sm font-medium"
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
                className="w-full min-h-[48px] px-4 rounded-2xl bg-surface-2 border border-line text-sm focus:outline-none focus:border-oneui"
              >
                {PROVIDERS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-ref"
                className="block text-sm font-medium"
              >
                {selectedProvider.idLabel}
                {selectedProvider.mode === "fetch" && (
                  <span className="font-normal text-ink-3">
                    {" "}
                    — e.g. 1234567890
                  </span>
                )}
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
                className="input-gradient w-full min-h-[48px] px-4 rounded-2xl font-mono-tabular text-lg font-medium focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-amount"
                className="block text-sm font-medium"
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
                className="input-gradient w-full min-h-[48px] px-4 rounded-2xl font-mono-tabular text-sm focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="add-bill-due-date"
                className="block text-sm font-medium"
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
                className="input-gradient w-full min-h-[48px] px-4 rounded-2xl text-sm focus:outline-none"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="md:col-span-3 text-xs font-semibold text-oneui-red-text flex items-center gap-1.5"
              >
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </p>
            )}

            <div className="md:col-span-3 flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="min-h-[40px] px-5 rounded-full bg-surface-2 text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-5 rounded-full bg-oneui hover:bg-oneui-dark text-white text-sm font-medium"
              >
                Save Account
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filter & Search Toolbar + Bill List */}
      <section className="bg-surface rounded-2xl border border-slate-200/80 dark:border-line shadow-sm p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Tracked-bills search — same search-bar pill as the home
                checker. */}
            <div className="search-bar flex w-full items-center gap-2 rounded-full px-3.5 sm:w-56">
              <label htmlFor="tracked-search" className="sr-only">
                Search tracked bills
              </label>
              <Search
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400 pointer-events-none"
              />
              <input
                id="tracked-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search label or ref..."
                className="min-w-0 flex-1 bg-transparent min-h-[48px] text-sm focus:outline-none"
              />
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
              Clear your search filter or add a new electricity account
              to track monthly due dates.
            </p>
            <button
              type="button"

              className="min-h-[40px] px-5 rounded-full bg-surface-2 text-sm font-semibold text-oneui-text"
            >
              Show All Bills
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-line" data-testid="tracked-bills-list">
            {filteredBills.map((bill) => {
              const dueDays = daysUntilDue(bill.dueDate);
              const dueLabel = dueDateLabel(bill.dueDate);
              return (
              <li
                key={bill.id}
                className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  <CategoryIcon category={bill.category} />
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-base font-medium text-ink truncate">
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
                      <span
                        className={
                          dueDays !== null && dueDays < 0
                            ? "font-semibold text-oneui-red-text"
                            : dueDays !== null && dueDays <= 3
                              ? "font-semibold text-oneui-amber-text"
                              : undefined
                        }
                      >
                        Due {bill.dueDate}
                        {dueLabel ? ` · ${dueLabel}` : ""}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 shrink-0">
                  <div className="text-lg font-semibold font-mono-tabular text-ink mr-2">
                    {formatPKR(bill.amount)}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenInChecker(bill.providerId, bill.referenceNumber)
                    }
                    aria-label={`View duplicate bill for ${bill.nickname}`}
                    className="min-h-[36px] px-3.5 rounded-full bg-surface-2 hover:bg-surface-3 text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View Bill</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteBill(bill.id)}
                    aria-label={`Remove ${bill.nickname}`}
                    className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-surface-2 text-ink-2 hover:text-oneui-red-text hover:bg-oneui-red-soft transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
