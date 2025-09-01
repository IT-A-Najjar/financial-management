"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  Home,
  Wallet,
  TrendingUp,
  Building2,
  Receipt,
  Plus,
  Minus,
  CreditCard,
  ArrowLeftRight,
  FileText,
  Menu,
  X,
  Edit,
  Save,
  Calendar,
  Users,
  Crown,
} from "lucide-react";
import Image from "next/image";

const navigationItems = [
  { id: "basic-data", label: "البيانات الأساسية", icon: Home },
  { id: "treasury", label: "الصندوق", icon: Wallet },
  { id: "financial-sources", label: "المصادر المالية", icon: TrendingUp },
  { id: "entities", label: "الجهات التابعة", icon: Building2 },
  { id: "expense-types", label: "طبيعة المصاريف", icon: Receipt },
  { id: "income", label: "الوارد", icon: Plus },
  { id: "outgoing-advances", label: "الصادر والسلف", icon: Minus },
  { id: "outgoing-expenses", label: "الصادر والمصروف", icon: CreditCard },
  { id: "currency-exchange", label: "تصريف العملات", icon: ArrowLeftRight },
  { id: "monthly-inventory", label: "الجرد الشهري", icon: FileText },
];

export default function FinancialManagement() {
  const [activeSection, setActiveSection] = useState("basic-data");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case "basic-data":
        return <BasicDataSection />;
      case "treasury":
        return <TreasurySection />;
      case "financial-sources":
        return <FinancialSourcesSection />;
      case "entities":
        return <EntitiesSection />;
      case "expense-types":
        return <ExpenseTypesSection />;
      case "income":
        return <IncomeSection />;
      case "outgoing-advances":
        return <OutgoingAdvancesSection />;
      case "outgoing-expenses":
        return <OutgoingExpensesSection />;
      case "currency-exchange":
        return <CurrencyExchangeSection />;
      case "monthly-inventory":
        return <MonthlyInventorySection />;
      default:
        return (
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-right text-[#002623]">
                {
                  navigationItems.find((item) => item.id === activeSection)
                    ?.label
                }
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-right text-muted-foreground">
                هذا القسم قيد التطوير...
              </p>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#edebe0] font-sans" dir="rtl">
      {/* Top Bar */}
      <header className="bg-[#002623] text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden text-white hover:bg-[#054239]"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
            <div className="flex items-center gap-3">
              <Image
                src="/logo.ai.svg"
                alt="شعار النظام"
                width={50} // العرض
                height={50} // الطول
                className="rounded-lg"
              />
              <div>
                <h1 className="text-xl font-bold">إدارة الوسط</h1>
                <p className="text-sm text-[#b9a779]">النظام المالي المتكامل</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#b9a779]">المسؤول المالي</span>
            <div className="w-8 h-8 bg-[#054239] rounded-full"></div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
          fixed lg:static inset-y-0 right-0 z-50 w-64 bg-[#054239] text-white transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
          lg:block
        `}
        >
          <div className="p-4 border-b border-[#428177]">
            <h2 className="text-lg font-semibold text-[#b9a779]">
              القوائم الرئيسية
            </h2>
          </div>
          <nav className="p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 p-3 rounded-lg text-right transition-colors
                    ${
                      activeSection === item.id
                        ? "bg-[#428177] text-white"
                        : "hover:bg-[#002623] text-[#b9a779]"
                    }
                  `}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:mr-0 bg-baner">{renderContent()}</main>
      </div>
    </div>
  );
}

function BasicDataSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    entityName: "إدارة الوسط",
    entityNumber: "15",
    fromYear: "2025",
    startDay: "الأحد",
    hijriDate: "28 صفر 1446",
    currentMonthDays: "30",
    brothersCount: "45",
    financialManager: "أحمد محمد الأحمد",
    generalEmir: "محمد أحمد السيد",
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to a database
    console.log("Saving data:", formData);
  };

  const weekDays = [
    "الأحد",
    "الاثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
    "السبت",
  ];

  if (isEditing) {
    return (
      <Card className="border-[#b9a779] shadow-lg">
        <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardTitle className="text-right flex items-center gap-2">
            <Edit size={24} />
            تعديل البيانات الأساسية
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="entityName"
                  className="text-right block text-[#002623] mb-2"
                >
                  اسم الجهة
                </Label>
                <Input
                  id="entityName"
                  value={formData.entityName}
                  onChange={(e) =>
                    setFormData({ ...formData, entityName: e.target.value })
                  }
                  className="text-right border-[#988561] focus:border-[#054239]"
                />
              </div>
              <div>
                <Label
                  htmlFor="entityNumber"
                  className="text-right block text-[#002623] mb-2"
                >
                  رقم الجهة
                </Label>
                <Input
                  id="entityNumber"
                  type="number"
                  value={formData.entityNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, entityNumber: e.target.value })
                  }
                  className="text-right border-[#988561] focus:border-[#054239]"
                />
              </div>
              <div>
                <Label
                  htmlFor="fromYear"
                  className="text-right block text-[#002623] mb-2"
                >
                  من السنة
                </Label>
                <Input
                  id="fromYear"
                  type="number"
                  value={formData.fromYear}
                  onChange={(e) =>
                    setFormData({ ...formData, fromYear: e.target.value })
                  }
                  className="text-right border-[#988561] focus:border-[#054239]"
                />
              </div>
              <div>
                <Label
                  htmlFor="startDay"
                  className="text-right block text-[#002623] mb-2"
                >
                  يبدأ بيوم
                </Label>
                <Select
                  value={formData.startDay}
                  onValueChange={(value) =>
                    setFormData({ ...formData, startDay: value })
                  }
                >
                  <SelectTrigger className="text-right border-[#988561]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {weekDays.map((day) => (
                      <SelectItem key={day} value={day}>
                        {day}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label
                  htmlFor="currentMonthDays"
                  className="text-right block text-[#002623] mb-2"
                >
                  عدد أيام الشهر الحالي
                </Label>
                <Input
                  id="currentMonthDays"
                  type="number"
                  value={formData.currentMonthDays}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      currentMonthDays: e.target.value,
                    })
                  }
                  className="text-right border-[#988561] focus:border-[#054239]"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="hijriDate"
                  className="text-right block text-[#002623] mb-2"
                >
                  الموافق هجري
                </Label>
                <Input
                  id="hijriDate"
                  value={formData.hijriDate}
                  onChange={(e) =>
                    setFormData({ ...formData, hijriDate: e.target.value })
                  }
                  className="text-right border-[#988561] focus:border-[#054239]"
                />
              </div>
              <div>
                <Label
                  htmlFor="brothersCount"
                  className="text-right block text-[#002623] mb-2"
                >
                  عدد الإخوة
                </Label>
                <Input
                  id="brothersCount"
                  type="number"
                  value={formData.brothersCount}
                  onChange={(e) =>
                    setFormData({ ...formData, brothersCount: e.target.value })
                  }
                  className="text-right border-[#988561] focus:border-[#054239]"
                />
              </div>
              <div>
                <Label
                  htmlFor="financialManager"
                  className="text-right block text-[#002623] mb-2"
                >
                  المسؤول المالي
                </Label>
                <Input
                  id="financialManager"
                  value={formData.financialManager}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      financialManager: e.target.value,
                    })
                  }
                  className="text-right border-[#988561] focus:border-[#054239]"
                />
              </div>
              <div>
                <Label
                  htmlFor="generalEmir"
                  className="text-right block text-[#002623] mb-2"
                >
                  أمير الجهة العامة
                </Label>
                <Input
                  id="generalEmir"
                  value={formData.generalEmir}
                  onChange={(e) =>
                    setFormData({ ...formData, generalEmir: e.target.value })
                  }
                  className="text-right border-[#988561] focus:border-[#054239]"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setIsEditing(false)}
              className="border-[#988561] text-[#002623] hover:bg-[#edebe0]"
            >
              إلغاء
            </Button>
            <Button
              onClick={handleSave}
              className="bg-[#054239] hover:bg-[#002623] text-white"
            >
              <Save size={16} className="ml-2" />
              حفظ التغييرات
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-[#b9a779] shadow-lg">
      <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
        <CardTitle className="text-right flex items-center gap-2">
          <Home size={24} />
          البيانات الأساسية للجهة
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-4 bg-[#edebe0] rounded-lg">
              <Building2 className="text-[#002623]" size={20} />
              <div className="text-right">
                <p className="text-sm text-[#988561]">اسم الجهة</p>
                <p className="font-semibold text-[#002623]">
                  {formData.entityName}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 bg-[#edebe0] rounded-lg">
              <span className="text-[#002623] font-bold">#</span>
              <div className="text-right">
                <p className="text-sm text-[#988561]">رقم الجهة</p>
                <p className="font-semibold text-[#002623]">
                  {formData.entityNumber}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 bg-[#edebe0] rounded-lg">
              <Users className="text-[#002623]" size={20} />
              <div className="text-right">
                <p className="text-sm text-[#988561]">المسؤول المالي</p>
                <p className="font-semibold text-[#002623]">
                  {formData.financialManager}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 bg-[#edebe0] rounded-lg">
              <Crown className="text-[#002623]" size={20} />
              <div className="text-right">
                <p className="text-sm text-[#988561]">أمير الجهة العامة</p>
                <p className="font-semibold text-[#002623]">
                  {formData.generalEmir}
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-4 bg-[#edebe0] rounded-lg">
              <Calendar className="text-[#002623]" size={20} />
              <div className="text-right">
                <p className="text-sm text-[#988561]">من السنة - يبدأ بيوم</p>
                <p className="font-semibold text-[#002623]">
                  {formData.fromYear} - {formData.startDay}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 bg-[#edebe0] rounded-lg">
              <span className="text-[#002623]">🕋</span>
              <div className="text-right">
                <p className="text-sm text-[#988561]">الموافق هجري</p>
                <p className="font-semibold text-[#002623]">
                  {formData.hijriDate}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 bg-[#edebe0] rounded-lg">
              <Calendar className="text-[#002623]" size={20} />
              <div className="text-right">
                <p className="text-sm text-[#988561]">عدد أيام الشهر الحالي</p>
                <p className="font-semibold text-[#002623]">
                  {formData.currentMonthDays} يوم
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 bg-[#edebe0] rounded-lg">
              <Users className="text-[#002623]" size={20} />
              <div className="text-right">
                <p className="text-sm text-[#988561]">عدد الإخوة</p>
                <p className="font-semibold text-[#002623]">
                  {formData.brothersCount}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <Button
            onClick={() => setIsEditing(true)}
            className="bg-[#054239] hover:bg-[#002623] text-white"
          >
            <Edit size={16} className="ml-2" />
            تعديل البيانات
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function TreasurySection() {
  const [currencies, setCurrencies] = useState([
    {
      name: "الليرة التركية",
      symbol: "₺",
      balance: 2000,
      debt: 500,
      rate: 0.3,
      color: "#054239",
    },
    {
      name: "الدولار الأمريكي",
      symbol: "$",
      balance: 500,
      debt: 100,
      rate: 34.0,
      color: "#428177",
    },
    {
      name: "الليرة السورية",
      symbol: "ل.س",
      balance: 150000,
      debt: 25000,
      rate: 0.02,
      color: "#988561",
    },
  ]);

  const [editingCurrency, setEditingCurrency] = useState(null);
  const [editForm, setEditForm] = useState({ balance: "", debt: "", rate: "" });

  const handleEditCurrency = (index) => {
    const currency = currencies[index];
    setEditForm({
      balance: currency.balance.toString(),
      debt: currency.debt.toString(),
      rate: currency.rate.toString(),
    });
    setEditingCurrency(index);
  };

  const handleSaveCurrency = () => {
    if (editingCurrency !== null) {
      const updatedCurrencies = [...currencies];
      updatedCurrencies[editingCurrency] = {
        ...updatedCurrencies[editingCurrency],
        balance: Number.parseFloat(editForm.balance) || 0,
        debt: Number.parseFloat(editForm.debt) || 0,
        rate: Number.parseFloat(editForm.rate) || 0,
      };
      setCurrencies(updatedCurrencies);
      setEditingCurrency(null);
    }
  };

  // Prepare data for charts
  const pieData = currencies.map((currency) => ({
    name: currency.name,
    value: currency.balance,
    color: currency.color,
  }));

  const barData = currencies.map((currency) => ({
    name: currency.symbol,
    balance: currency.balance,
    debt: currency.debt,
  }));

  const totalBalance = currencies.reduce(
    (sum, curr) => sum + curr.balance * curr.rate,
    0
  );
  const totalDebt = currencies.reduce(
    (sum, curr) => sum + curr.debt * curr.rate,
    0
  );

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card className="border-[#054239] bg-gradient-to-r from-[#054239] to-[#428177] text-white">
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-semibold mb-2">إجمالي الرصيد</h3>
            <p className="text-3xl font-bold">{totalBalance.toFixed(2)} $</p>
          </CardContent>
        </Card>
        <Card className="border-red-500 bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-semibold mb-2">إجمالي الديون</h3>
            <p className="text-3xl font-bold">{totalDebt.toFixed(2)} $</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="border-[#b9a779]">
          <CardHeader>
            <CardTitle className="text-right text-[#002623]">
              توزيع العملات
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-[#b9a779]">
          <CardHeader>
            <CardTitle className="text-right text-[#002623]">
              الرصيد مقابل الديون
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="balance" fill="#054239" name="الرصيد" />
                <Bar dataKey="debt" fill="#dc2626" name="الديون" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Currency Details */}
      <Card className="border-[#b9a779] shadow-lg">
        <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardTitle className="text-right flex items-center gap-2">
            <Wallet size={24} />
            تفاصيل العملات
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {currencies.map((currency, index) => (
              <Card
                key={index}
                className="border-[#428177] hover:shadow-lg transition-shadow"
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-right text-[#002623] text-lg flex items-center justify-between">
                    {currency.name}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditCurrency(index)}
                      className="border-[#988561] text-[#002623] hover:bg-[#edebe0]"
                    >
                      <Edit size={14} />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-right">
                    <p className="text-sm text-[#988561]">الرصيد الحالي</p>
                    <p className="text-xl font-bold text-[#054239]">
                      {currency.balance.toLocaleString()} {currency.symbol}
                    </p>
                    <p className="text-sm text-[#428177]">
                      ≈ {(currency.balance * currency.rate).toFixed(2)} $
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#988561]">الديون المرحلة</p>
                    <p className="text-lg font-semibold text-red-600">
                      {currency.debt.toLocaleString()} {currency.symbol}
                    </p>
                    <p className="text-sm text-red-500">
                      ≈ {(currency.debt * currency.rate).toFixed(2)} $
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#988561]">سعر الصرف</p>
                    <p className="text-sm text-[#428177] font-semibold">
                      1 {currency.symbol} = {currency.rate} $
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#988561]">الصافي</p>
                    <p
                      className={`text-lg font-bold ${
                        currency.balance - currency.debt >= 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {(currency.balance - currency.debt).toLocaleString()}{" "}
                      {currency.symbol}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Edit Currency Dialog */}
      <Dialog
        open={editingCurrency !== null}
        onOpenChange={() => setEditingCurrency(null)}
      >
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right text-[#002623]">
              تعديل بيانات{" "}
              {editingCurrency !== null
                ? currencies[editingCurrency]?.name
                : ""}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label
                htmlFor="balance"
                className="text-right block text-[#002623] mb-2"
              >
                الرصيد الحالي
              </Label>
              <Input
                id="balance"
                type="number"
                value={editForm.balance}
                onChange={(e) =>
                  setEditForm({ ...editForm, balance: e.target.value })
                }
                className="text-right border-[#988561] focus:border-[#054239]"
              />
            </div>
            <div>
              <Label
                htmlFor="debt"
                className="text-right block text-[#002623] mb-2"
              >
                الديون المرحلة
              </Label>
              <Input
                id="debt"
                type="number"
                value={editForm.debt}
                onChange={(e) =>
                  setEditForm({ ...editForm, debt: e.target.value })
                }
                className="text-right border-[#988561] focus:border-[#054239]"
              />
            </div>
            <div>
              <Label
                htmlFor="rate"
                className="text-right block text-[#002623] mb-2"
              >
                سعر الصرف (مقابل الدولار)
              </Label>
              <Input
                id="rate"
                type="number"
                step="0.01"
                value={editForm.rate}
                onChange={(e) =>
                  setEditForm({ ...editForm, rate: e.target.value })
                }
                className="text-right border-[#988561] focus:border-[#054239]"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setEditingCurrency(null)}
                className="border-[#988561] text-[#002623] hover:bg-[#edebe0]"
              >
                إلغاء
              </Button>
              <Button
                onClick={handleSaveCurrency}
                className="bg-[#054239] hover:bg-[#002623] text-white"
              >
                <Save size={16} className="ml-2" />
                حفظ
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function FinancialSourcesSection() {
  const [sources, setSources] = useState([
    {
      id: 1,
      number: "001",
      name: "الإدارة",
      description: "المصدر الرئيسي للإدارة",
    },
    {
      id: 2,
      number: "002",
      name: "مشاريع",
      description: "عوائد المشاريع التجارية",
    },
    { id: 3, number: "003", name: "تبرعات", description: "التبرعات والهبات" },
  ]);
  const [isAddingSource, setIsAddingSource] = useState(false);
  const [editingSource, setEditingSource] = useState(null);
  const [formData, setFormData] = useState({
    number: "",
    name: "",
    description: "",
  });

  const handleAddSource = () => {
    if (formData.number && formData.name) {
      setSources([...sources, { id: Date.now(), ...formData }]);
      setFormData({ number: "", name: "", description: "" });
      setIsAddingSource(false);
    }
  };

  const handleEditSource = (source) => {
    setFormData({
      number: source.number,
      name: source.name,
      description: source.description,
    });
    setEditingSource(source.id);
  };

  const handleUpdateSource = () => {
    setSources(
      sources.map((s) => (s.id === editingSource ? { ...s, ...formData } : s))
    );
    setEditingSource(null);
    setFormData({ number: "", name: "", description: "" });
  };

  const handleDeleteSource = (id) => {
    setSources(sources.filter((s) => s.id !== id));
  };

  return (
    <Card className="border-[#b9a779] shadow-lg">
      <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
        <CardTitle className="text-right flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp size={24} />
            المصادر المالية
          </div>
          <Button
            onClick={() => setIsAddingSource(true)}
            className="bg-[#054239] hover:bg-[#002623] text-white"
            size="sm"
          >
            <Plus size={16} className="ml-1" />
            إضافة مصدر
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {sources.map((source) => (
            <Card key={source.id} className="border-[#428177]">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="text-right flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-[#054239] text-white px-2 py-1 rounded text-sm">
                        {source.number}
                      </span>
                      <h3 className="font-semibold text-[#002623]">
                        {source.name}
                      </h3>
                    </div>
                    <p className="text-sm text-[#988561]">
                      {source.description}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditSource(source)}
                      className="border-[#988561] text-[#002623]"
                    >
                      <Edit size={14} />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteSource(source.id)}
                      className="border-red-500 text-red-600 hover:bg-red-50"
                    >
                      <X size={14} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>

      {/* Add/Edit Source Dialog */}
      <Dialog
        open={isAddingSource || editingSource !== null}
        onOpenChange={() => {
          setIsAddingSource(false);
          setEditingSource(null);
          setFormData({ number: "", name: "", description: "" });
        }}
      >
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right text-[#002623]">
              {editingSource ? "تعديل المصدر المالي" : "إضافة مصدر مالي جديد"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                رقم المصدر
              </Label>
              <Input
                value={formData.number}
                onChange={(e) =>
                  setFormData({ ...formData, number: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="001"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                اسم المصدر
              </Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="الإدارة"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                الوصف
              </Label>
              <Input
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="وصف المصدر المالي"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddingSource(false);
                  setEditingSource(null);
                  setFormData({ number: "", name: "", description: "" });
                }}
                className="border-[#988561] text-[#002623]"
              >
                إلغاء
              </Button>
              <Button
                onClick={editingSource ? handleUpdateSource : handleAddSource}
                className="bg-[#054239] hover:bg-[#002623] text-white"
              >
                {editingSource ? "تحديث" : "إضافة"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function EntitiesSection() {
  const [entities, setEntities] = useState([
    {
      id: 1,
      name: "إدارة الوسط",
      number: "15",
      isMain: true,
      children: [
        { id: 2, name: "فرع دمشق", number: "15-01", parentId: 1 },
        { id: 3, name: "فرع حلب", number: "15-02", parentId: 1 },
        { id: 4, name: "فرع حمص", number: "15-03", parentId: 1 },
      ],
    },
  ]);
  const [expandedEntities, setExpandedEntities] = useState(new Set([1]));
  const [isAddingEntity, setIsAddingEntity] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    parentId: null,
  });

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedEntities);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedEntities(newExpanded);
  };

  const handleAddEntity = () => {
    if (formData.name && formData.number) {
      const newEntity = { id: Date.now(), ...formData };
      if (formData.parentId) {
        // Add as child
        setEntities(
          entities.map((entity) =>
            entity.id === formData.parentId
              ? { ...entity, children: [...(entity.children || []), newEntity] }
              : entity
          )
        );
      } else {
        // Add as main entity
        setEntities([
          ...entities,
          { ...newEntity, isMain: true, children: [] },
        ]);
      }
      setFormData({ name: "", number: "", parentId: null });
      setIsAddingEntity(false);
    }
  };

  return (
    <Card className="border-[#b9a779] shadow-lg">
      <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
        <CardTitle className="text-right flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 size={24} />
            الجهات التابعة
          </div>
          <Button
            onClick={() => setIsAddingEntity(true)}
            className="bg-[#054239] hover:bg-[#002623] text-white"
            size="sm"
          >
            <Plus size={16} className="ml-1" />
            إضافة جهة
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {entities.map((entity) => (
            <div
              key={entity.id}
              className="border border-[#428177] rounded-lg p-4"
            >
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggleExpanded(entity.id)}
              >
                <div className="text-right flex-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-[#054239] text-white px-3 py-1 rounded font-semibold">
                      {entity.number}
                    </span>
                    <h3 className="font-bold text-[#002623] text-lg">
                      {entity.name}
                    </h3>
                    {entity.isMain && (
                      <span className="bg-[#b9a779] text-white px-2 py-1 rounded text-xs">
                        الجهة الرئيسية
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {entity.children && entity.children.length > 0 && (
                    <span className="text-sm text-[#988561]">
                      ({entity.children.length} فروع)
                    </span>
                  )}
                  <Button size="sm" variant="ghost" className="text-[#002623]">
                    {expandedEntities.has(entity.id) ? "−" : "+"}
                  </Button>
                </div>
              </div>

              {expandedEntities.has(entity.id) &&
                entity.children &&
                entity.children.length > 0 && (
                  <div className="mt-4 mr-6 space-y-2">
                    {entity.children.map((child) => (
                      <div
                        key={child.id}
                        className="flex items-center gap-2 p-3 bg-[#edebe0] rounded-lg"
                      >
                        <span className="bg-[#428177] text-white px-2 py-1 rounded text-sm">
                          {child.number}
                        </span>
                        <span className="text-[#002623] font-medium">
                          {child.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
            </div>
          ))}
        </div>
      </CardContent>

      {/* Add Entity Dialog */}
      <Dialog open={isAddingEntity} onOpenChange={setIsAddingEntity}>
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right text-[#002623]">
              إضافة جهة جديدة
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                اسم الجهة
              </Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="فرع دمشق"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                رقم الجهة
              </Label>
              <Input
                value={formData.number}
                onChange={(e) =>
                  setFormData({ ...formData, number: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="15-01"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                الجهة الأم
              </Label>
              <Select
                value={formData.parentId?.toString() || ""}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    parentId: value ? Number.parseInt(value) : null,
                  })
                }
              >
                <SelectTrigger className="text-right border-[#988561]">
                  <SelectValue placeholder="اختر الجهة الأم (اختياري)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">جهة رئيسية</SelectItem>
                  {entities.map((entity) => (
                    <SelectItem key={entity.id} value={entity.id.toString()}>
                      {entity.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddingEntity(false);
                  setFormData({ name: "", number: "", parentId: null });
                }}
                className="border-[#988561] text-[#002623]"
              >
                إلغاء
              </Button>
              <Button
                onClick={handleAddEntity}
                className="bg-[#054239] hover:bg-[#002623] text-white"
              >
                إضافة
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function ExpenseTypesSection() {
  const [expenseTypes, setExpenseTypes] = useState([
    {
      id: 1,
      number: "001",
      name: "وقود",
      description: "مصاريف الوقود والمحروقات",
    },
    {
      id: 2,
      number: "002",
      name: "طعام",
      description: "مصاريف الطعام والشراب",
    },
    {
      id: 3,
      number: "003",
      name: "مرافق",
      description: "فواتير الكهرباء والماء والإنترنت",
    },
    {
      id: 4,
      number: "004",
      name: "صيانة",
      description: "أعمال الصيانة والإصلاح",
    },
  ]);
  const [isAddingType, setIsAddingType] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [formData, setFormData] = useState({
    number: "",
    name: "",
    description: "",
  });

  const handleAddType = () => {
    if (formData.number && formData.name) {
      setExpenseTypes([...expenseTypes, { id: Date.now(), ...formData }]);
      setFormData({ number: "", name: "", description: "" });
      setIsAddingType(false);
    }
  };

  const handleEditType = (type) => {
    setFormData({
      number: type.number,
      name: type.name,
      description: type.description,
    });
    setEditingType(type.id);
  };

  const handleUpdateType = () => {
    setExpenseTypes(
      expenseTypes.map((t) =>
        t.id === editingType ? { ...t, ...formData } : t
      )
    );
    setEditingType(null);
    setFormData({ number: "", name: "", description: "" });
  };

  const handleDeleteType = (id) => {
    setExpenseTypes(expenseTypes.filter((t) => t.id !== id));
  };

  return (
    <Card className="border-[#b9a779] shadow-lg">
      <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
        <CardTitle className="text-right flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Receipt size={24} />
            طبيعة المصاريف
          </div>
          <Button
            onClick={() => setIsAddingType(true)}
            className="bg-[#054239] hover:bg-[#002623] text-white"
            size="sm"
          >
            <Plus size={16} className="ml-1" />
            إضافة نوع
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {expenseTypes.map((type) => (
            <Card key={type.id} className="border-[#428177]">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-right flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-[#054239] text-white px-2 py-1 rounded text-sm">
                        {type.number}
                      </span>
                      <h3 className="font-semibold text-[#002623]">
                        {type.name}
                      </h3>
                    </div>
                    <p className="text-sm text-[#988561]">{type.description}</p>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditType(type)}
                      className="border-[#988561] text-[#002623] p-1"
                    >
                      <Edit size={12} />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteType(type.id)}
                      className="border-red-500 text-red-600 hover:bg-red-50 p-1"
                    >
                      <X size={12} />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>

      {/* Add/Edit Type Dialog */}
      <Dialog
        open={isAddingType || editingType !== null}
        onOpenChange={() => {
          setIsAddingType(false);
          setEditingType(null);
          setFormData({ number: "", name: "", description: "" });
        }}
      >
        <DialogContent className="sm:max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right text-[#002623]">
              {editingType ? "تعديل نوع المصروف" : "إضافة نوع مصروف جديد"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                رقم النوع
              </Label>
              <Input
                value={formData.number}
                onChange={(e) =>
                  setFormData({ ...formData, number: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="001"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                اسم النوع
              </Label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="وقود"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                الوصف
              </Label>
              <Input
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="وصف نوع المصروف"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddingType(false);
                  setEditingType(null);
                  setFormData({ number: "", name: "", description: "" });
                }}
                className="border-[#988561] text-[#002623]"
              >
                إلغاء
              </Button>
              <Button
                onClick={editingType ? handleUpdateType : handleAddType}
                className="bg-[#054239] hover:bg-[#002623] text-white"
              >
                {editingType ? "تحديث" : "إضافة"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function IncomeSection() {
  const [incomeRecords, setIncomeRecords] = useState([
    {
      id: 1,
      date: "2025-01-15",
      amount: 5000,
      currency: "₺",
      source: "الإدارة",
      receiptNumber: "001",
      description: "دعم شهري من الإدارة",
      receivedBy: "أحمد محمد",
    },
    {
      id: 2,
      date: "2025-01-10",
      amount: 200,
      currency: "$",
      source: "تبرعات",
      receiptNumber: "002",
      description: "تبرع من أحد المحسنين",
      receivedBy: "محمد أحمد",
    },
  ]);
  const [isAddingIncome, setIsAddingIncome] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    currency: "₺",
    source: "",
    receiptNumber: "",
    description: "",
    receivedBy: "",
  });

  const currencies = ["₺", "$", "ل.س"];
  const sources = ["الإدارة", "مشاريع", "تبرعات"];

  const handleAddIncome = () => {
    if (formData.amount && formData.source && formData.date) {
      setIncomeRecords([
        ...incomeRecords,
        {
          id: Date.now(),
          ...formData,
          amount: Number.parseFloat(formData.amount),
        },
      ]);
      setFormData({
        date: "",
        amount: "",
        currency: "₺",
        source: "",
        receiptNumber: "",
        description: "",
        receivedBy: "",
      });
      setIsAddingIncome(false);
    }
  };

  const totalIncome = incomeRecords.reduce(
    (sum, record) => sum + record.amount,
    0
  );

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="border-[#054239] bg-gradient-to-r from-[#054239] to-[#428177] text-white">
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">إجمالي الواردات</h3>
          <p className="text-3xl font-bold">{totalIncome.toLocaleString()}</p>
          <p className="text-sm opacity-90">({incomeRecords.length} عملية)</p>
        </CardContent>
      </Card>

      <Card className="border-[#b9a779] shadow-lg">
        <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardTitle className="text-right flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Plus size={24} />
              سجل الواردات
            </div>
            <Button
              onClick={() => setIsAddingIncome(true)}
              className="bg-[#054239] hover:bg-[#002623] text-white"
              size="sm"
            >
              <Plus size={16} className="ml-1" />
              إضافة وارد
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {incomeRecords.map((record) => (
              <Card key={record.id} className="border-[#428177]">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">المبلغ والعملة</p>
                      <p className="text-xl font-bold text-green-600">
                        {record.amount.toLocaleString()} {record.currency}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">المصدر</p>
                      <p className="font-semibold text-[#002623]">
                        {record.source}
                      </p>
                      <p className="text-sm text-[#428177]">
                        إيصال رقم: {record.receiptNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">التاريخ والمستلم</p>
                      <p className="font-medium text-[#002623]">
                        {record.date}
                      </p>
                      <p className="text-sm text-[#428177]">
                        {record.receivedBy}
                      </p>
                    </div>
                  </div>
                  {record.description && (
                    <div className="mt-3 text-right">
                      <p className="text-sm text-[#988561]">الوصف</p>
                      <p className="text-sm text-[#002623]">
                        {record.description}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Income Dialog */}
      <Dialog open={isAddingIncome} onOpenChange={setIsAddingIncome}>
        <DialogContent className="sm:max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right text-[#002623]">
              إضافة وارد جديد
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  المبلغ
                </Label>
                <Input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="text-right border-[#988561]"
                  placeholder="5000"
                />
              </div>
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  العملة
                </Label>
                <Select
                  value={formData.currency}
                  onValueChange={(value) =>
                    setFormData({ ...formData, currency: value })
                  }
                >
                  <SelectTrigger className="text-right border-[#988561]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency} value={currency}>
                        {currency}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                المصدر
              </Label>
              <Select
                value={formData.source}
                onValueChange={(value) =>
                  setFormData({ ...formData, source: value })
                }
              >
                <SelectTrigger className="text-right border-[#988561]">
                  <SelectValue placeholder="اختر المصدر" />
                </SelectTrigger>
                <SelectContent>
                  {sources.map((source) => (
                    <SelectItem key={source} value={source}>
                      {source}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  التاريخ
                </Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="text-right border-[#988561]"
                />
              </div>
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  رقم الإيصال
                </Label>
                <Input
                  value={formData.receiptNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, receiptNumber: e.target.value })
                  }
                  className="text-right border-[#988561]"
                  placeholder="001"
                />
              </div>
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                المستلم
              </Label>
              <Input
                value={formData.receivedBy}
                onChange={(e) =>
                  setFormData({ ...formData, receivedBy: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="اسم المستلم"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                الوصف (اختياري)
              </Label>
              <Input
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="وصف العملية"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsAddingIncome(false)}
                className="border-[#988561] text-[#002623]"
              >
                إلغاء
              </Button>
              <Button
                onClick={handleAddIncome}
                className="bg-[#054239] hover:bg-[#002623] text-white"
              >
                إضافة
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function OutgoingAdvancesSection() {
  const [advances, setAdvances] = useState([
    {
      id: 1,
      date: "2025-01-12",
      amount: 1000,
      currency: "₺",
      entity: "فرع دمشق",
      advanceNumber: "ADV001",
      description: "سلفة شهرية للفرع",
      approvedBy: "أحمد محمد",
    },
  ]);
  const [isAddingAdvance, setIsAddingAdvance] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    currency: "₺",
    entity: "",
    advanceNumber: "",
    description: "",
    approvedBy: "",
  });

  const currencies = ["₺", "$", "ل.س"];
  const entities = ["فرع دمشق", "فرع حلب", "فرع حمص"];

  const handleAddAdvance = () => {
    if (formData.amount && formData.entity && formData.date) {
      setAdvances([
        ...advances,
        {
          id: Date.now(),
          ...formData,
          amount: Number.parseFloat(formData.amount),
        },
      ]);
      setFormData({
        date: "",
        amount: "",
        currency: "₺",
        entity: "",
        advanceNumber: "",
        description: "",
        approvedBy: "",
      });
      setIsAddingAdvance(false);
    }
  };

  const totalAdvances = advances.reduce(
    (sum, advance) => sum + advance.amount,
    0
  );

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="border-orange-500 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">إجمالي السلف</h3>
          <p className="text-3xl font-bold">{totalAdvances.toLocaleString()}</p>
          <p className="text-sm opacity-90">({advances.length} سلفة)</p>
        </CardContent>
      </Card>

      <Card className="border-[#b9a779] shadow-lg">
        <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardTitle className="text-right flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Minus size={24} />
              سجل السلف والصادر
            </div>
            <Button
              onClick={() => setIsAddingAdvance(true)}
              className="bg-[#054239] hover:bg-[#002623] text-white"
              size="sm"
            >
              <Plus size={16} className="ml-1" />
              إضافة سلفة
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {advances.map((advance) => (
              <Card key={advance.id} className="border-[#428177]">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">المبلغ والعملة</p>
                      <p className="text-xl font-bold text-orange-600">
                        {advance.amount.toLocaleString()} {advance.currency}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">الجهة المستلمة</p>
                      <p className="font-semibold text-[#002623]">
                        {advance.entity}
                      </p>
                      <p className="text-sm text-[#428177]">
                        رقم السلفة: {advance.advanceNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">التاريخ والمعتمد</p>
                      <p className="font-medium text-[#002623]">
                        {advance.date}
                      </p>
                      <p className="text-sm text-[#428177]">
                        {advance.approvedBy}
                      </p>
                    </div>
                  </div>
                  {advance.description && (
                    <div className="mt-3 text-right">
                      <p className="text-sm text-[#988561]">الوصف</p>
                      <p className="text-sm text-[#002623]">
                        {advance.description}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Advance Dialog */}
      <Dialog open={isAddingAdvance} onOpenChange={setIsAddingAdvance}>
        <DialogContent className="sm:max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right text-[#002623]">
              إضافة سلفة جديدة
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  المبلغ
                </Label>
                <Input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="text-right border-[#988561]"
                  placeholder="1000"
                />
              </div>
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  العملة
                </Label>
                <Select
                  value={formData.currency}
                  onValueChange={(value) =>
                    setFormData({ ...formData, currency: value })
                  }
                >
                  <SelectTrigger className="text-right border-[#988561]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency} value={currency}>
                        {currency}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                الجهة المستلمة
              </Label>
              <Select
                value={formData.entity}
                onValueChange={(value) =>
                  setFormData({ ...formData, entity: value })
                }
              >
                <SelectTrigger className="text-right border-[#988561]">
                  <SelectValue placeholder="اختر الجهة" />
                </SelectTrigger>
                <SelectContent>
                  {entities.map((entity) => (
                    <SelectItem key={entity} value={entity}>
                      {entity}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  التاريخ
                </Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="text-right border-[#988561]"
                />
              </div>
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  رقم السلفة
                </Label>
                <Input
                  value={formData.advanceNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, advanceNumber: e.target.value })
                  }
                  className="text-right border-[#988561]"
                  placeholder="ADV001"
                />
              </div>
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                المعتمد من
              </Label>
              <Input
                value={formData.approvedBy}
                onChange={(e) =>
                  setFormData({ ...formData, approvedBy: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="اسم المعتمد"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                الوصف (اختياري)
              </Label>
              <Input
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="وصف السلفة"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsAddingAdvance(false)}
                className="border-[#988561] text-[#002623]"
              >
                إلغاء
              </Button>
              <Button
                onClick={handleAddAdvance}
                className="bg-[#054239] hover:bg-[#002623] text-white"
              >
                إضافة
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function OutgoingExpensesSection() {
  const [expenses, setExpenses] = useState([
    {
      id: 1,
      date: "2025-01-14",
      amount: 500,
      currency: "₺",
      type: "وقود",
      invoiceNumber: "INV001",
      description: "تعبئة وقود للمركبات",
      paidBy: "محمد أحمد",
    },
  ]);
  const [isAddingExpense, setIsAddingExpense] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    currency: "₺",
    type: "",
    invoiceNumber: "",
    description: "",
    paidBy: "",
  });

  const currencies = ["₺", "$", "ل.س"];
  const expenseTypes = ["وقود", "طعام", "مرافق", "صيانة"];

  const handleAddExpense = () => {
    if (formData.amount && formData.type && formData.date) {
      setExpenses([
        ...expenses,
        {
          id: Date.now(),
          ...formData,
          amount: Number.parseFloat(formData.amount),
        },
      ]);
      setFormData({
        date: "",
        amount: "",
        currency: "₺",
        type: "",
        invoiceNumber: "",
        description: "",
        paidBy: "",
      });
      setIsAddingExpense(false);
    }
  };

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="border-red-500 bg-gradient-to-r from-red-500 to-red-600 text-white">
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">إجمالي المصروفات</h3>
          <p className="text-3xl font-bold">{totalExpenses.toLocaleString()}</p>
          <p className="text-sm opacity-90">({expenses.length} مصروف)</p>
        </CardContent>
      </Card>

      <Card className="border-[#b9a779] shadow-lg">
        <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardTitle className="text-right flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CreditCard size={24} />
              سجل المصروفات
            </div>
            <Button
              onClick={() => setIsAddingExpense(true)}
              className="bg-[#054239] hover:bg-[#002623] text-white"
              size="sm"
            >
              <Plus size={16} className="ml-1" />
              إضافة مصروف
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {expenses.map((expense) => (
              <Card key={expense.id} className="border-[#428177]">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">المبلغ والعملة</p>
                      <p className="text-xl font-bold text-red-600">
                        {expense.amount.toLocaleString()} {expense.currency}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">نوع المصروف</p>
                      <p className="font-semibold text-[#002623]">
                        {expense.type}
                      </p>
                      <p className="text-sm text-[#428177]">
                        فاتورة رقم: {expense.invoiceNumber}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">التاريخ والدافع</p>
                      <p className="font-medium text-[#002623]">
                        {expense.date}
                      </p>
                      <p className="text-sm text-[#428177]">{expense.paidBy}</p>
                    </div>
                  </div>
                  {expense.description && (
                    <div className="mt-3 text-right">
                      <p className="text-sm text-[#988561]">الوصف</p>
                      <p className="text-sm text-[#002623]">
                        {expense.description}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Expense Dialog */}
      <Dialog open={isAddingExpense} onOpenChange={setIsAddingExpense}>
        <DialogContent className="sm:max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-right text-[#002623]">
              إضافة مصروف جديد
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  المبلغ
                </Label>
                <Input
                  type="number"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="text-right border-[#988561]"
                  placeholder="500"
                />
              </div>
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  العملة
                </Label>
                <Select
                  value={formData.currency}
                  onValueChange={(value) =>
                    setFormData({ ...formData, currency: value })
                  }
                >
                  <SelectTrigger className="text-right border-[#988561]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency} value={currency}>
                        {currency}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                نوع المصروف
              </Label>
              <Select
                value={formData.type}
                onValueChange={(value) =>
                  setFormData({ ...formData, type: value })
                }
              >
                <SelectTrigger className="text-right border-[#988561]">
                  <SelectValue placeholder="اختر نوع المصروف" />
                </SelectTrigger>
                <SelectContent>
                  {expenseTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  التاريخ
                </Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="text-right border-[#988561]"
                />
              </div>
              <div>
                <Label className="text-right block text-[#002623] mb-2">
                  رقم الفاتورة
                </Label>
                <Input
                  value={formData.invoiceNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, invoiceNumber: e.target.value })
                  }
                  className="text-right border-[#988561]"
                  placeholder="INV001"
                />
              </div>
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                الدافع
              </Label>
              <Input
                value={formData.paidBy}
                onChange={(e) =>
                  setFormData({ ...formData, paidBy: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="اسم الدافع"
              />
            </div>
            <div>
              <Label className="text-right block text-[#002623] mb-2">
                الوصف (اختياري)
              </Label>
              <Input
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="text-right border-[#988561]"
                placeholder="وصف المصروف"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsAddingExpense(false)}
                className="border-[#988561] text-[#002623]"
              >
                إلغاء
              </Button>
              <Button
                onClick={handleAddExpense}
                className="bg-[#054239] hover:bg-[#002623] text-white"
              >
                إضافة
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CurrencyExchangeSection() {
  const [exchangeRecords, setExchangeRecords] = useState([
    {
      id: 1,
      date: "2025-01-13",
      fromAmount: 1000,
      fromCurrency: "₺",
      toAmount: 300,
      toCurrency: "$",
      rate: 0.3,
      description: "تصريف ليرة تركية لدولار",
    },
  ]);
  const [fromAmount, setFromAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("₺");
  const [toCurrency, setToCurrency] = useState("$");
  const [exchangeRate, setExchangeRate] = useState(0.3);
  const [description, setDescription] = useState("");

  const currencies = [
    { symbol: "₺", name: "الليرة التركية" },
    { symbol: "$", name: "الدولار الأمريكي" },
    { symbol: "ل.س", name: "الليرة السورية" },
  ];

  const exchangeRates = {
    "₺-$": 0.3,
    "$-₺": 3.33,
    "₺-ل.س": 50,
    "ل.س-₺": 0.02,
    "$-ل.س": 1500,
    "ل.س-$": 0.00067,
  };

  const calculateExchange = () => {
    if (!fromAmount) return 0;
    const rate = exchangeRates[`${fromCurrency}-${toCurrency}`] || exchangeRate;
    return (Number.parseFloat(fromAmount) * rate).toFixed(2);
  };

  const handleExchange = () => {
    if (fromAmount && fromCurrency !== toCurrency) {
      const toAmount = calculateExchange();
      const newRecord = {
        id: Date.now(),
        date: new Date().toISOString().split("T")[0],
        fromAmount: Number.parseFloat(fromAmount),
        fromCurrency,
        toAmount: Number.parseFloat(toAmount),
        toCurrency,
        rate: exchangeRates[`${fromCurrency}-${toCurrency}`] || exchangeRate,
        description: description || `تصريف ${fromCurrency} إلى ${toCurrency}`,
      };
      setExchangeRecords([newRecord, ...exchangeRecords]);
      setFromAmount("");
      setDescription("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Exchange Calculator */}
      <Card className="border-[#b9a779] shadow-lg">
        <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardTitle className="text-right flex items-center gap-2">
            <ArrowLeftRight size={24} />
            حاسبة تصريف العملات
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* From Currency */}
            <div className="space-y-4">
              <h3 className="text-right font-semibold text-[#002623] text-lg">
                من العملة
              </h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-right block text-[#002623] mb-2">
                    المبلغ
                  </Label>
                  <Input
                    type="number"
                    value={fromAmount}
                    onChange={(e) => setFromAmount(e.target.value)}
                    className="text-right border-[#988561] text-2xl font-bold"
                    placeholder="1000"
                  />
                </div>
                <div>
                  <Label className="text-right block text-[#002623] mb-2">
                    العملة
                  </Label>
                  <Select value={fromCurrency} onValueChange={setFromCurrency}>
                    <SelectTrigger className="text-right border-[#988561]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((currency) => (
                        <SelectItem
                          key={currency.symbol}
                          value={currency.symbol}
                        >
                          {currency.symbol} - {currency.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* To Currency */}
            <div className="space-y-4">
              <h3 className="text-right font-semibold text-[#002623] text-lg">
                إلى العملة
              </h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-right block text-[#002623] mb-2">
                    المبلغ المحول
                  </Label>
                  <div className="p-4 bg-[#edebe0] rounded-lg border-2 border-[#054239]">
                    <p className="text-right text-3xl font-bold text-[#054239]">
                      {calculateExchange()} {toCurrency}
                    </p>
                  </div>
                </div>
                <div>
                  <Label className="text-right block text-[#002623] mb-2">
                    العملة
                  </Label>
                  <Select value={toCurrency} onValueChange={setToCurrency}>
                    <SelectTrigger className="text-right border-[#988561]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((currency) => (
                        <SelectItem
                          key={currency.symbol}
                          value={currency.symbol}
                        >
                          {currency.symbol} - {currency.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Exchange Rate Display */}
          <div className="mt-6 p-4 bg-[#428177] text-white rounded-lg text-center">
            <p className="text-lg">
              سعر الصرف: 1 {fromCurrency} ={" "}
              {exchangeRates[`${fromCurrency}-${toCurrency}`] || exchangeRate}{" "}
              {toCurrency}
            </p>
          </div>

          {/* Description and Action */}
          <div className="mt-6 space-y-4">
            <div>
              <Label className="text-right block text-white mb-2">
                وصف العملية (اختياري)
              </Label>
              <Input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="text-right border-[#988561]"
                placeholder="وصف عملية التصريف"
              />
            </div>
            <div className="flex justify-center">
              <Button
                onClick={handleExchange}
                disabled={!fromAmount || fromCurrency === toCurrency}
                className="bg-[#054239] hover:bg-[#002623] text-white px-8 py-3 text-lg"
              >
                <ArrowLeftRight size={20} className="ml-2" />
                تنفيذ عملية التصريف
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exchange History */}
      <Card className="border-[#b9a779] shadow-lg">
        <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardTitle className="text-right flex items-center gap-2">
            <FileText size={24} />
            سجل عمليات التصريف
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {exchangeRecords.map((record) => (
              <Card key={record.id} className="border-[#428177]">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">من</p>
                      <p className="text-lg font-bold text-red-600">
                        {record.fromAmount.toLocaleString()}{" "}
                        {record.fromCurrency}
                      </p>
                    </div>
                    <div className="text-center flex items-center justify-center">
                      <div className="flex items-center gap-2">
                        <ArrowLeftRight className="text-[#428177]" size={20} />
                        <span className="text-sm text-[#988561]">
                          سعر: {record.rate}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#988561]">إلى</p>
                      <p className="text-lg font-bold text-green-600">
                        {record.toAmount.toLocaleString()} {record.toCurrency}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 text-right">
                    <p className="text-sm text-[#988561]">
                      التاريخ: {record.date}
                    </p>
                    {record.description && (
                      <p className="text-sm text-[#002623] mt-1">
                        {record.description}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function MonthlyInventorySection() {
  // Sample data for monthly report
  const monthlyData = {
    month: "يناير 2025",
    totalIncome: 7200,
    totalExpenses: 3500,
    totalAdvances: 1000,
    finalBalance: 2700,
    carryForwardDebt: 800,
    netBalance: 1900,
  };

  const incomeBySource = [
    { name: "الإدارة", amount: 5000, percentage: 69.4 },
    { name: "مشاريع", amount: 1500, percentage: 20.8 },
    { name: "تبرعات", amount: 700, percentage: 9.7 },
  ];

  const expensesByType = [
    { name: "وقود", amount: 1500, percentage: 42.9 },
    { name: "طعام", amount: 800, percentage: 22.9 },
    { name: "مرافق", amount: 700, percentage: 20.0 },
    { name: "صيانة", amount: 500, percentage: 14.3 },
  ];

  const chartData = [
    { name: "الواردات", value: monthlyData.totalIncome, color: "#054239" },
    { name: "المصروفات", value: monthlyData.totalExpenses, color: "#dc2626" },
    { name: "السلف", value: monthlyData.totalAdvances, color: "#ea580c" },
  ];

  return (
    <div className="space-y-6">
      {/* Monthly Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-[#054239] bg-gradient-to-r from-[#054239] to-[#428177] text-white">
          <CardContent className="p-4 text-center">
            <h3 className="text-sm font-semibold mb-1">إجمالي الواردات</h3>
            <p className="text-2xl font-bold">
              {monthlyData.totalIncome.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="border-red-500 bg-gradient-to-r from-red-500 to-red-600 text-white">
          <CardContent className="p-4 text-center">
            <h3 className="text-sm font-semibold mb-1">إجمالي المصروفات</h3>
            <p className="text-2xl font-bold">
              {monthlyData.totalExpenses.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="border-orange-500 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
          <CardContent className="p-4 text-center">
            <h3 className="text-sm font-semibold mb-1">إجمالي السلف</h3>
            <p className="text-2xl font-bold">
              {monthlyData.totalAdvances.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="border-[#b9a779] bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardContent className="p-4 text-center">
            <h3 className="text-sm font-semibold mb-1">الرصيد النهائي</h3>
            <p className="text-2xl font-bold">
              {monthlyData.finalBalance.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-[#b9a779]">
          <CardHeader>
            <CardTitle className="text-right text-[#002623]">
              نظرة عامة على الشهر
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) =>
                    `${name}: ${value.toLocaleString()}`
                  }
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-[#b9a779]">
          <CardHeader>
            <CardTitle className="text-right text-[#002623]">
              الواردات حسب المصدر
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={incomeBySource} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="amount" fill="#054239" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Report */}
      <Card className="border-[#b9a779] shadow-lg">
        <CardHeader className="bg-gradient-to-r from-[#988561] to-[#b9a779] text-white">
          <CardTitle className="text-right flex items-center gap-2">
            <FileText size={24} />
            التقرير الشهري المفصل - {monthlyData.month}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Income Breakdown */}
            <div>
              <h3 className="text-right font-bold text-[#002623] text-lg mb-4">
                تفصيل الواردات
              </h3>
              <div className="space-y-3">
                {incomeBySource.map((source, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-[#edebe0] rounded-lg"
                  >
                    <div className="text-right flex-1">
                      <p className="font-semibold text-[#002623]">
                        {source.name}
                      </p>
                      <p className="text-sm text-[#988561]">
                        {source.percentage}% من الإجمالي
                      </p>
                    </div>
                    <p className="font-bold text-green-600">
                      {source.amount.toLocaleString()}
                    </p>
                  </div>
                ))}
                <div className="border-t-2 border-[#054239] pt-3">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-[#002623]">الإجمالي</p>
                    <p className="font-bold text-[#054239] text-lg">
                      {monthlyData.totalIncome.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Expense Breakdown */}
            <div>
              <h3 className="text-right font-bold text-[#002623] text-lg mb-4">
                تفصيل المصروفات
              </h3>
              <div className="space-y-3">
                {expensesByType.map((expense, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-[#edebe0] rounded-lg"
                  >
                    <div className="text-right flex-1">
                      <p className="font-semibold text-[#002623]">
                        {expense.name}
                      </p>
                      <p className="text-sm text-[#988561]">
                        {expense.percentage}% من الإجمالي
                      </p>
                    </div>
                    <p className="font-bold text-red-600">
                      {expense.amount.toLocaleString()}
                    </p>
                  </div>
                ))}
                <div className="border-t-2 border-red-500 pt-3">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-[#002623]">الإجمالي</p>
                    <p className="font-bold text-red-600 text-lg">
                      {monthlyData.totalExpenses.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Final Balance Calculation */}
          <div className="mt-8 p-6 bg-gradient-to-r from-[#054239] to-[#428177] text-white rounded-lg">
            <h3 className="text-right font-bold text-xl mb-4">
              الحساب النهائي للشهر
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>إجمالي الواردات</span>
                <span className="font-bold">
                  +{monthlyData.totalIncome.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>إجمالي المصروفات</span>
                <span className="font-bold">
                  -{monthlyData.totalExpenses.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>إجمالي السلف</span>
                <span className="font-bold">
                  -{monthlyData.totalAdvances.toLocaleString()}
                </span>
              </div>
              <div className="border-t border-white/30 pt-3">
                <div className="flex items-center justify-between text-lg">
                  <span className="font-bold">الرصيد قبل الديون المرحلة</span>
                  <span className="font-bold">
                    {monthlyData.finalBalance.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span>الديون المرحلة من الشهر السابق</span>
                <span className="font-bold">
                  -{monthlyData.carryForwardDebt.toLocaleString()}
                </span>
              </div>
              <div className="border-t-2 border-white pt-3">
                <div className="flex items-center justify-between text-xl">
                  <span className="font-bold">الرصيد النهائي الصافي</span>
                  <span className="font-bold text-[#b9a779]">
                    {monthlyData.netBalance.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
