export default function Contact() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Contact</h1>

      <form className="flex flex-col gap-3 mt-4 max-w-md">
        <input className="border p-2" placeholder="Name" />
        <input className="border p-2" placeholder="Email" />
        <textarea className="border p-2" placeholder="Message"></textarea>
        <button className="bg-black text-white p-2">
          Send
        </button>
      </form>
    </div>
  );
}