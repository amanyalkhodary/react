
import { useEffect, useState } from "react";
import ShortVideos from "./components/ShortVideos";
function App() {
  return(
    <ShortVideos/>
  )
//   const [loading, setLoading] = useState(true);
//   const [posts, setPosts] = useState([]);
//   const [error, setError] = useState(null);

//   // Fetch API
//   const fetchPosts = async (signal) => {
//     try {
//       setLoading(true);
//       setError(null);

//       const res = await fetch(
//         "https://jsonplaceholder.typicode.com/posts",
//         { signal }
//       );

//       if (!res.ok) {
//         throw new Error("Failed to fetch posts");
//       }

//       const data = await res.json();

//       setPosts(data);

//     } catch (err) {

//       if (err.name === "AbortError") return;

//       setError(err.message);
//       console.error("There is an error:", err);

//     } finally {

//       if (!signal?.aborted) {
//         setLoading(false);
//       }

//       console.log("Done");
//     }
//   };

//   // useEffect
//   useEffect(() => {

//     const controller = new AbortController();

//     fetchPosts(controller.signal);

//     return () => {
//       controller.abort();
//     };

//   }, []);

//   // Loading
//   if (loading) {
//     return (
//       <p className="text-center mt-10 text-xl font-semibold">
//         Loading...
//       </p>
//     );
//   }

//   // Error
//   if (error) {
//     return (
//       <div className="text-center mt-10">

//         <p className="text-red-500 mb-4">
//           {error}
//         </p>

//         <button
//           onClick={() => fetchPosts()}
//           className="bg-blue-600 text-white px-5 py-2 rounded-lg"
//         >
//           Try Again
//         </button>

//       </div>
//     );
//   }

//   // Display Posts
//   return (
//     <div className="max-w-7xl mx-auto mt-10 p-5">

//       <h1 className="text-3xl font-bold text-center mb-8">
//         Posts
//       </h1>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

//         {posts.map((p) => (

//           <div
//             key={p.id}
//             className="border border-gray-300 rounded-xl p-5 shadow-sm hover:shadow-lg transition"
//           >

//             <h2 className="text-xl font-semibold mb-3">
//               {p.title}
//             </h2>

//             <p className="text-gray-600 leading-7">
//               {p.body}
//             </p>

//             <span className="block mt-4 text-sm text-blue-600">
//               Post #{p.id}
//             </span>

//           </div>

//         ))}

//       </div>
//     </div>
//   );
}

export default App;
