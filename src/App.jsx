import { useState } from "react";
import PostsList from "./features/post/PostsList";
import "./App.css";
import AddPostForm from "./features/post/AddPostForm";
import { Routes, Route } from "react-router-dom";
import SinglePostPage from "./features/post/SinglePostPage";
import Layout from "./components/Layout";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<PostsList />} />
        <Route path="posts">
          <Route index element={<AddPostForm />} />
          <Route path=":postId" element={<SinglePostPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
