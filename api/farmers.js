import farmers from "../data/farmers.json";

export default function handler(req, res) {
  const { khatha } = req.query;

  if (!khatha) {
    return res.status(200).json(farmers);
  }

  const result = farmers.filter(row =>
    String(row["Khatha No"] || "")
      .toLowerCase()
      .includes(khatha.toLowerCase())
  );

  res.status(200).json(result);
}
