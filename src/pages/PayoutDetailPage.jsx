import "./PayoutDetailPage.css";

import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowLeftRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Coins,
  IndianRupee,
  Info,
  Landmark,
  LoaderCircle,
  RefreshCw,
  XCircle,
} from "lucide-react";

import { vendorApi } from "../services/api";


function number(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}


function currency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(number(value));
}


function formatDate(value) {
  if (!value) return "Not recorded";
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not recorded";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}


function normalizeDetail(response) {
  const value =
    response?.data?.payout ||
    response?.payout ||
    response?.data ||
    response;

  return value && typeof value === "object" && !Array.isArray(value)
    ? value
    : null;
}


function statusLabel(value) {
  const status = String(value || "").trim().toLowerCase();
  return (
    {
      pending: "Pending",
      unpaid: "Unpaid",
      processing: "Processing",
      paid: "Paid",
      failed: "Failed",
    }[status] || "Unpaid"
  );
}


function PayoutBadge({ status }) {
  const normalized = String(status || "unpaid").trim().toLowerCase();

  const Icon =
    normalized === "paid"
      ? CheckCircle2
      : normalized === "failed"
        ? XCircle
        : Clock3;

  return (
    <span className={`avpay-badge avpay-badge--${normalized}`}>
      <Icon size={14} />
      {statusLabel(normalized)}
    </span>
  );
}


function DetailMetric({
  title,
  valueText,
  subtext,
  icon: Icon,
  tone = "default",
}) {
  return (
    <div
      className={`avpay-metric avpay-metric--${tone}`}
      style={{ cursor: "default" }}
    >
      <div className="avpay-metric-top">
        <span>{title}</span>

        <span className="avpay-metric-icon">
          <Icon size={20} />
        </span>
      </div>

      <strong>{valueText}</strong>

      <small>{subtext}</small>
    </div>
  );
}


export default function PayoutDetailPage() {
  const navigate = useNavigate();
  const { payoutId } = useParams();

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadDetail = useCallback(
    async (silent = false) => {
      if (!payoutId) {
        setError("Payout ID was not provided.");
        setLoading(false);
        return;
      }

      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError("");

      try {
        const response = await vendorApi.getPayout(payoutId);
        const data = normalizeDetail(response);

        if (!data?.id) {
          throw new Error("Unable to load vendor payout details.");
        }

        setDetail(data);
      } catch (err) {
        if (!silent) {
          setDetail(null);
        }
        setError(
          err?.message || "Unable to load vendor payout details."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [payoutId]
  );

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  const isBill = detail?.record_type === "bill";
  const items = Array.isArray(detail?.items) ? detail.items : [];
  const normalizedStatus = String(
    detail?.transfer_status || detail?.status || "unpaid"
  )
    .trim()
    .toLowerCase();

  const payableTotal = number(
    detail?.totals?.vendor_payable ?? detail?.amount
  );
  const paidTotal = number(
    detail?.totals?.paid ??
      (normalizedStatus === "paid" ? payableTotal : 0)
  );
  const unpaidTotal = number(
    detail?.totals?.unpaid ??
      (normalizedStatus === "paid" ? 0 : payableTotal)
  );

  const recordCode =
    detail?.payout_id ||
    detail?.payment_reference ||
    (isBill
      ? `BILL-${String(detail?.bill_id || detail?.id || "")
          .replace(/^bill-/, "")
          .slice(0, 8)
          .toUpperCase()}`
      : `PAY-${String(detail?.id || "").slice(0, 8).toUpperCase()}`);

  return (
    <div className="avpay-page avpay-detail-page">
      <header className="avpay-page-header">
        <div>
          <span className="avpay-eyebrow">
            VENDOR PAYOUT DETAILS
          </span>

          <h1>{detail ? recordCode : "Payout Details"}</h1>

          <p>
            {detail
              ? `${detail.vendor_name || "Vendor Settlement"} · ${
                  isBill ? "Vendor bill" : "Vendor payout"
                } with ${items.length} order record${
                  items.length === 1 ? "" : "s"
                }.`
              : "Order-by-order vendor payable and payment status."}
          </p>
        </div>

        <div className="avpay-header-actions">
          <button
            type="button"
            className="avpay-btn avpay-btn--outline"
            onClick={() => navigate("/payouts")}
          >
            <ArrowLeft size={16} />
            Back to Payouts
          </button>

          <button
            type="button"
            className="avpay-btn avpay-btn--primary"
            onClick={() => loadDetail(true)}
            disabled={loading || refreshing}
          >
            <RefreshCw
              size={16}
              className={refreshing ? "avpay-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </header>

      {loading ? (
        <div className="avpay-page-state">
          <LoaderCircle className="avpay-spin" size={30} />
          <h2>Loading payout details</h2>
          <p>Retrieving your settlement and order breakdown.</p>
        </div>
      ) : error && !detail ? (
        <div className="avpay-page-state">
          <AlertCircle size={32} />
          <h2>Unable to load payout details</h2>
          <p>{error}</p>
          <button
            type="button"
            className="avpay-btn avpay-btn--primary"
            onClick={() => loadDetail()}
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      ) : !detail ? null : (
        <>
          {error && (
            <div className="avpay-alert" role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {/* SUMMARY */}
          <section className="avpay-summary-grid">
            <article className="avpay-main-card">
              <div className="avpay-main-card-top">
                <div>
                  <span>
                    {isBill ? "FINAL PAYABLE" : "TOTAL PAYABLE"}
                  </span>
                  <h2>{recordCode}</h2>
                </div>

                <span className="avpay-main-icon">
                  <IndianRupee size={23} />
                </span>
              </div>

              <strong>{currency(payableTotal)}</strong>

              <p>
                {isBill
                  ? `Bill period: ${formatDate(
                      detail.period_start
                    )} – ${formatDate(detail.period_end)}`
                  : `Created on ${formatDate(detail.created_at)}`}
              </p>

              <div className="avpay-main-footer">
                <CheckCircle2 size={17} />
                Status: {statusLabel(normalizedStatus)} ·{" "}
                {items.length} order record
                {items.length === 1 ? "" : "s"}
              </div>
            </article>

            <div className="avpay-metrics-grid">
              <DetailMetric
                title="Paid Amount"
                valueText={currency(paidTotal)}
                subtext={
                  normalizedStatus === "paid"
                    ? "Recorded as paid"
                    : "Awaiting completion"
                }
                icon={CheckCircle2}
                tone="paid"
              />

              <DetailMetric
                title="Unpaid Amount"
                valueText={currency(unpaidTotal)}
                subtext={`${items.length} line item${
                  items.length === 1 ? "" : "s"
                }`}
                icon={Clock3}
                tone="unpaid"
              />

              {isBill ? (
                <>
                  <DetailMetric
                    title="Gross Sales"
                    valueText={currency(detail.gross_sales)}
                    subtext="Included in bill period"
                    icon={Coins}
                  />

                  <DetailMetric
                    title="Return Adjustments"
                    valueText={currency(detail.return_adjustments)}
                    subtext="Completed return deductions"
                    icon={ArrowLeftRight}
                    tone="pending"
                  />
                </>
              ) : (
                <>
                  <DetailMetric
                    title="Payment Reference"
                    valueText={
                      detail.payment_reference || "Not assigned"
                    }
                    subtext="Recorded transfer reference"
                    icon={Landmark}
                  />

                  <DetailMetric
                    title="Processed Date"
                    valueText={formatDate(
                      detail.processed_at || detail.created_at
                    )}
                    subtext="Settlement timestamp"
                    icon={CalendarDays}
                  />
                </>
              )}
            </div>
          </section>

          {/* SETTLEMENT & ORDER BREAKDOWN */}
          <section className="avpay-section">
            <header className="avpay-section-header">
              <div>
                <span className="avpay-eyebrow">
                  SETTLEMENT BREAKDOWN
                </span>
                <h2>Order Records</h2>
                <p>
                  Line-item breakdown for{" "}
                  {detail.vendor_name || "your business"} ({recordCode}
                  ).
                </p>
              </div>

              <div className="avpay-record-count">
                <strong>{items.length}</strong>
                <span>order records</span>
              </div>
            </header>

            <div className="avpay-detail-meta">
              <div className="avpay-detail-meta-item">
                <span>Selected Record</span>
                <strong className="avpay-monospace">{recordCode}</strong>
              </div>

              <div className="avpay-detail-meta-item">
                <span>Record Status</span>
                <PayoutBadge status={normalizedStatus} />
              </div>

              {isBill ? (
                <>
                  <div className="avpay-detail-meta-item">
                    <span>Bill Period</span>
                    <strong>
                      {formatDate(detail.period_start)} –{" "}
                      {formatDate(detail.period_end)}
                    </strong>
                  </div>

                  <div className="avpay-detail-meta-item">
                    <span>Generated</span>
                    <strong>
                      {formatDate(
                        detail.bill_created_at || detail.created_at
                      )}
                    </strong>
                  </div>
                </>
              ) : (
                <>
                  <div className="avpay-detail-meta-item">
                    <span>Created</span>
                    <strong>{formatDate(detail.created_at)}</strong>
                  </div>

                  <div className="avpay-detail-meta-item">
                    <span>Transfer Reference</span>
                    <strong className="avpay-monospace">
                      {detail.payment_reference || "Not assigned"}
                    </strong>
                  </div>
                </>
              )}
            </div>

            {items.length === 0 ? (
              <div className="avpay-empty">
                <h3>No order line items found</h3>
                <p>
                  No order records are attached to this payout
                  record.
                </p>
              </div>
            ) : (
              <div className="avpay-table-wrap">
                <table className="avpay-table avpay-detail-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Entry</th>
                      <th>Product</th>
                      <th>Date</th>
                      <th className="avpay-center">Qty</th>
                      <th className="avpay-num">Unit Price</th>
                      <th className="avpay-num">Item Total</th>
                      {isBill && (
                        <>
                          <th className="avpay-num">Gross Sales</th>
                          <th className="avpay-num">
                            Return Adjustment
                          </th>
                        </>
                      )}
                      <th className="avpay-num">Vendor Payable</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong className="avpay-reference">
                            {item.order_number ||
                              item.order_id ||
                              "—"}
                          </strong>
                        </td>

                        <td>
                          {item.entry_type === "return"
                            ? "Return / Refund"
                            : item.entry_type === "exchange"
                              ? "Exchange"
                              : "Sale"}
                        </td>

                        <td className="avpay-detail-product">
                          {item.product_name || "—"}
                        </td>

                        <td>{formatDate(item.created_at)}</td>

                        <td className="avpay-center">
                          {item.quantity ?? "—"}
                        </td>

                        <td className="avpay-num">
                          {currency(item.unit_price)}
                        </td>

                        <td className="avpay-num">
                          {currency(item.total_price)}
                        </td>

                        {isBill && (
                          <>
                            <td className="avpay-num">
                              {currency(item.gross_sales)}
                            </td>

                            <td className="avpay-num">
                              {currency(item.adjustment_amount)}
                            </td>
                          </>
                        )}

                        <td className="avpay-amount avpay-num">
                          <strong>
                            {currency(item.vendor_payable)}
                          </strong>
                        </td>

                        <td>
                          <PayoutBadge
                            status={
                              item.payout_status === "paid"
                                ? "paid"
                                : "unpaid"
                            }
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <footer className="avpay-table-footer">
              <span>
                Showing {items.length} order record
                {items.length === 1 ? "" : "s"}
              </span>

              <div className="avpay-detail-footer-totals">
                <span>
                  Total payable:{" "}
                  <strong>{currency(payableTotal)}</strong>
                </span>
                <span>
                  Paid: <strong>{currency(paidTotal)}</strong>
                </span>
                <span>
                  Unpaid: <strong>{currency(unpaidTotal)}</strong>
                </span>
              </div>
            </footer>
          </section>

          <div className="avpay-information">
            <Info size={20} />

            <div>
              <strong>About this payout record</strong>

              <p>
                This breakdown reflects the payout and bill status
                recorded by AUMVEDA for your orders. Payments are
                marked as Paid once Admin records the completed
                settlement.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
