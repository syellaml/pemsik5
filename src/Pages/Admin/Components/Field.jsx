import Label from "@/Pages/Admin/Components/Label";

// Pembungkus 1 field form: label + input (children) + pesan error
const Field = ({ label, htmlFor, error, children }) => (
  <div>
    <Label htmlFor={htmlFor}>{label}</Label>
    {children}
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

export default Field;
