const DetailRow = ({ label, children }) => (
  <tr className="border-b border-gray-100 last:border-0">
    <td className="py-2 px-4 font-medium w-48 align-top">{label}</td>
    <td className="py-2 px-4">{children}</td>
  </tr>
);

export default DetailRow;
