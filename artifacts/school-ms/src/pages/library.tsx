import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Search, Plus, Book, BookOpenCheck } from "lucide-react";

const BOOKS = [
  { id: "BK-001", title: "Things Fall Apart", author: "Chinua Achebe", category: "Literature", copies: 15, available: 12 },
  { id: "BK-002", title: "New General Mathematics JSS 2", author: "M.F. Macrae", category: "Textbook", copies: 30, available: 5 },
  { id: "BK-003", title: "Essential Biology", author: "M.C. Michael", category: "Textbook", copies: 20, available: 0 },
  { id: "BK-004", title: "The Lion and the Jewel", author: "Wole Soyinka", category: "Literature", copies: 10, available: 10 },
];

export default function Library() {
  return (
    <AppLayout>
      <PageHeader 
        title="Library Management" 
        description="Catalog of books and borrowing tracking."
        action={
          <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl font-medium">
            <Plus className="w-4 h-4" /> Add Book
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
           <div className="bg-primary/10 p-3 rounded-xl"><Book className="w-6 h-6 text-primary"/></div>
           <div><p className="text-sm text-muted-foreground">Total Titles</p><h4 className="text-2xl font-bold">1,450</h4></div>
        </div>
        <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
           <div className="bg-secondary/10 p-3 rounded-xl"><BookOpenCheck className="w-6 h-6 text-secondary"/></div>
           <div><p className="text-sm text-muted-foreground">Currently Borrowed</p><h4 className="text-2xl font-bold text-secondary">342</h4></div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl shadow-sm">
        <div className="p-4 border-b border-border flex justify-between items-center bg-muted/30">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Search books..." className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-lg text-sm outline-none" />
          </div>
          <div className="flex border border-border rounded-lg overflow-hidden bg-background">
            <button className="px-4 py-2 text-sm font-medium bg-muted text-foreground">Catalog</button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted/50">Borrowings</button>
          </div>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
            <tr>
              <th className="px-6 py-4">Book Title</th>
              <th className="px-6 py-4">Author</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4 text-center">Total Copies</th>
              <th className="px-6 py-4 text-center">Available</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {BOOKS.map((book) => (
              <tr key={book.id} className="hover:bg-muted/30">
                <td className="px-6 py-4 font-medium">{book.title}</td>
                <td className="px-6 py-4">{book.author}</td>
                <td className="px-6 py-4">
                  <span className="bg-muted px-2 py-1 rounded text-xs">{book.category}</span>
                </td>
                <td className="px-6 py-4 text-center">{book.copies}</td>
                <td className="px-6 py-4 text-center font-bold">{book.available}</td>
                <td className="px-6 py-4">
                  {book.available > 0 
                    ? <span className="text-secondary text-xs font-bold bg-secondary/10 px-2 py-1 rounded">Available</span>
                    : <span className="text-destructive text-xs font-bold bg-destructive/10 px-2 py-1 rounded">Out of Stock</span>
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
