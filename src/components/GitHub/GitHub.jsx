import "./GitHub.css";

const GitHub = () => {
  return (
    <section className="github" id="github">
      <h2>GitHub Statistics</h2>

      <div className="github-container">

        <img
          src="https://github-readme-stats.vercel.app/api?username=SANNKUMARSAH&show_icons=true&theme=tokyonight"
          alt="GitHub Stats"
        />

        <img
          src="https://github-readme-streak-stats.herokuapp.com/?user=SANNKUMARSAH&theme=tokyonight"
          alt="GitHub Streak"
        />

        <img
          src="https://github-readme-stats.vercel.app/api/top-langs/?username=SANNKUMARSAH&layout=compact&theme=tokyonight"
          alt="Top Languages"
        />

      </div>
    </section>
  );
};

export default GitHub;