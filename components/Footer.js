import Container from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-800 bg-black py-12">
      <Container className="text-center">
        <p className="text-sm font-medium text-slate-500">
          © {year}{" "}
          <span className="text-slate-300">Kaviprakaash V R</span>
          <span className="text-slate-600"> · </span>
          <span className="text-slate-600">All rights reserved.</span>
        </p>
      </Container>
    </footer>
  );
}
