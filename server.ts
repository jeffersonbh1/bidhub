import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Data
  let buyers = [
    { id: '1', name: 'Tech Solutions Ltd', cnpj: '12.345.678/0001-90', address: 'Rua A, 123', city: 'São Paulo', uf: 'SP', email: 'contact@techsolutions.com', segments: ['TI', 'Hardware'], status: 'active' },
    { id: '2', name: 'Global Logistics', cnpj: '98.765.432/0001-10', address: 'Av. B, 456', city: 'Rio de Janeiro', uf: 'RJ', email: 'info@globallogistics.com', segments: ['Transporte'], status: 'active' },
  ];

  let suppliers = [
    { id: '1', name: 'Office Supply Co', cnpj: '11.222.333/0001-44', address: 'Rua C, 789', city: 'Curitiba', uf: 'PR', email: 'sales@officesupply.com', segments: ['Papelaria', 'Móveis'], status: 'active' },
    { id: '2', name: 'Clean & Clear', cnpj: '55.444.333/0001-22', address: 'Rua D, 101', city: 'Belo Horizonte', uf: 'MG', email: 'contact@cleanclear.com', segments: ['Limpeza'], status: 'active' },
  ];

  const segments = ['Papelaria', 'TI', 'Limpeza', 'Transporte', 'Hardware', 'Móveis', 'Construção'];

  const products = [
    { id: '1', name: 'Papel A4', description: 'Pacote 500 folhas', unit: 'Pacote', category: 'Papelaria', buyerId: '1' },
    { id: '2', name: 'Notebook Pro', description: 'i7, 16GB RAM', unit: 'Unidade', category: 'TI', buyerId: '1' },
  ];

  let employees = [
    { id: '1', name: 'Admin User', email: 'admin@bidhub.com', role: 'admin', status: 'active', companyId: '1' },
    { id: '2', name: 'João Silva', email: 'joao@techsolutions.com', role: 'buyer', status: 'active', companyId: '1' },
    { id: '3', name: 'Maria Souza', email: 'maria@techsolutions.com', role: 'buyer', status: 'inactive', companyId: '1' },
  ];

  // Auth API
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    // Simple mock auth
    if (email === "admin@bidhub.com" && password === "admin123") {
      res.json({
        user: { id: '1', email: 'admin@bidhub.com', role: 'admin', name: 'Admin User', status: 'active' },
        token: 'mock-jwt-token'
      });
    } else if (email === "buyer@bidhub.com" && password === "buyer123") {
      res.json({
        user: { id: '2', email: 'buyer@bidhub.com', role: 'buyer', name: 'Buyer User', status: 'active' },
        token: 'mock-jwt-token-buyer'
      });
    } else if (email === "supplier@bidhub.com" && password === "supplier123") {
      res.json({
        user: { id: '3', email: 'supplier@bidhub.com', role: 'supplier', name: 'Supplier User', status: 'active' },
        token: 'mock-jwt-token-supplier'
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  });

  app.post("/api/profile/password", (req, res) => {
    const { currentPassword, newPassword } = req.body;
    // Mock password update
    console.log(`Password update requested. Current: ${currentPassword}, New: ${newPassword}`);
    res.json({ message: "Senha alterada com sucesso" });
  });

  // Employees API
  app.get("/api/employees", (req, res) => res.json(employees));
  app.put("/api/employees/:id", (req, res) => {
    employees = employees.map(e => e.id === req.params.id ? { ...e, ...req.body } : e);
    res.json(employees.find(e => e.id === req.params.id));
  });

  // Buyers API
  app.get("/api/buyers", (req, res) => res.json(buyers));
  app.post("/api/buyers", (req, res) => {
    const newBuyer = { ...req.body, id: Math.random().toString(36).substr(2, 9) };
    buyers.push(newBuyer);
    res.status(201).json(newBuyer);
  });
  app.put("/api/buyers/:id", (req, res) => {
    buyers = buyers.map(b => b.id === req.params.id ? { ...b, ...req.body } : b);
    res.json(buyers.find(b => b.id === req.params.id));
  });
  app.delete("/api/buyers/:id", (req, res) => {
    buyers = buyers.filter(b => b.id !== req.params.id);
    res.status(204).send();
  });

  // Suppliers API
  app.get("/api/suppliers", (req, res) => res.json(suppliers));
  app.post("/api/suppliers", (req, res) => {
    const newSupplier = { ...req.body, id: Math.random().toString(36).substr(2, 9) };
    suppliers.push(newSupplier);
    res.status(201).json(newSupplier);
  });
  app.put("/api/suppliers/:id", (req, res) => {
    suppliers = suppliers.map(s => s.id === req.params.id ? { ...s, ...req.body } : s);
    res.json(suppliers.find(s => s.id === req.params.id));
  });
  app.delete("/api/suppliers/:id", (req, res) => {
    suppliers = suppliers.filter(s => s.id !== req.params.id);
    res.status(204).send();
  });

  // Segments API
  app.get("/api/segments", (req, res) => res.json(segments));

  // Products API
  app.get("/api/products", (req, res) => res.json(products));
  app.post("/api/products", (req, res) => {
    const newProduct = { ...req.body, id: Math.random().toString(36).substr(2, 9) };
    products.push(newProduct);
    res.status(201).json(newProduct);
  });

  // Dashboard Stats
  app.get("/api/dashboard/stats", (req, res) => {
    res.json({
      activeQuotes: 12,
      totalSavings: "R$ 45.200,00",
      suppliersCount: suppliers.length,
      recentQuotes: [
        { id: '1', title: 'Material de Escritório Q1', status: 'Em Aberto', date: '2024-03-10' },
        { id: '2', title: 'Equipamentos TI', status: 'Finalizado', date: '2024-03-08' },
        { id: '3', title: 'Serviços de Limpeza', status: 'Em Análise', date: '2024-03-12' },
      ]
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
