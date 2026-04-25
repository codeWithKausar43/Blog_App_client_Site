export default async function AboutPage() {

  await new Promise((resolve) => {
    return setTimeout(resolve, 3000);
  });

  return (
    <div>
      <h1>About Page</h1>
    </div>
  );
}   