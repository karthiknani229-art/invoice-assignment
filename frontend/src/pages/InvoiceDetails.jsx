import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function InvoiceDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchInvoice();
    // eslint-disable-next-line
  }, []);

  const fetchInvoice = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/invoices/${id}`
      );
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddPayment = async () => {
    const amount = prompt("Enter payment amount:");

    if (!amount) return;

    try {
      await axios.post(
        `http://localhost:5000/api/invoices/${id}/payments`,
        { amount: Number(amount) }
      );
      fetchInvoice();
    } catch (err) {
      alert(err.response?.data?.message || "Payment failed");
    }
  };

  if (!data) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Inter, Arial",
        maxWidth: "900px",
        margin: "40px auto",
        background: "#f5f7fb",
        minHeight: "100vh",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "24px" }}>Invoice Details</h1>

      {/* Header Card */}
      <div
        style={{
          border: "1px solid #e5e7eb",
          padding: "24px",
          borderRadius: "14px",
          background: "white",
          boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
          marginBottom: "24px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "8px" }}>
          {data.invoice.invoiceNumber}
        </h2>
        <p>
          <strong>Customer:</strong> {data.invoice.customerName}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span
            style={{
              padding: "6px 12px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: "600",
              background:
                data.invoice.status === "PAID"
                  ? "#dcfce7"
                  : "#fef3c7",
              color:
                data.invoice.status === "PAID"
                  ? "#166534"
                  : "#92400e",
            }}
          >
            {data.invoice.status}
          </span>
        </p>

        <p>
          <strong>Issue Date:</strong>{" "}
          {new Date(data.invoice.issueDate).toLocaleDateString()}
        </p>
        <p>
          <strong>Due Date:</strong>{" "}
          {new Date(data.invoice.dueDate).toLocaleDateString()}
        </p>
      </div>

      {/* Line Items */}
      <h2 style={{ marginBottom: "12px" }}>Line Items</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          borderRadius: "10px",
          overflow: "hidden",
          marginBottom: "24px",
        }}
      >
        <thead style={{ background: "#f9fafb" }}>
          <tr>
            <th style={{ padding: "12px", textAlign: "left" }}>
              Description
            </th>
            <th style={{ padding: "12px" }}>Qty</th>
            <th style={{ padding: "12px" }}>Unit Price</th>
            <th style={{ padding: "12px" }}>Line Total</th>
          </tr>
        </thead>

        <tbody>
          {data.lineItems.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ padding: "14px" }}>
                No line items
              </td>
            </tr>
          ) : (
            data.lineItems.map((item) => (
              <tr key={item._id} style={{ borderTop: "1px solid #eee" }}>
                <td style={{ padding: "12px", textAlign: "left" }}>
                  {item.description}
                </td>
                <td style={{ padding: "12px" }}>{item.quantity}</td>
                <td style={{ padding: "12px" }}>
                  ₹{item.unitPrice}
                </td>
                <td style={{ padding: "12px" }}>
                  ₹{item.lineTotal}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Totals */}
      <h2 style={{ marginBottom: "12px" }}>Totals</h2>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "14px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
          marginBottom: "24px",
          textAlign: "center",
        }}
      >
        <p>Total: ₹{data.total}</p>
        <p>Amount Paid: ₹{data.amountPaid}</p>
        <p style={{ fontWeight: "700" }}>
          Balance Due: ₹{data.balanceDue}
        </p>
      </div>

      {/* Payments */}
      <h2 style={{ marginBottom: "12px" }}>Payments</h2>

      <button
        onClick={handleAddPayment}
        style={{
          padding: "10px 18px",
          marginBottom: "16px",
          background: "#111827",
          color: "white",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "600",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          display: "inline-block",
        }}
      >
        + Add Payment
      </button>

      {data.payments.length === 0 && <p>No payments yet</p>}

      {data.payments.map((p) => (
        <div
          key={p._id}
          style={{
            border: "1px solid #eee",
            padding: "12px",
            borderRadius: "10px",
            marginBottom: "10px",
            background: "white",
            transition: "all 0.2s ease",
          }}
        >
          ₹{p.amount} —{" "}
          {new Date(p.paymentDate).toLocaleDateString()}
        </div>
      ))}
    </div>
  );
}

export default InvoiceDetails;
