const ReactionBar = () => {
  const reactions = [
    { emoji: "😍", label: "like" },
    { emoji: "👎", label: "dislike" },
    { emoji: "😢", label: "cry" },
    { emoji: "😱", label: "damn" },
    { emoji: "😂", label: "lol" },
    { emoji: "🥰", label: "cute" },
    { emoji: "😮", label: "omg" },
    { emoji: "🏆", label: "win" },
    { emoji: "🤯", label: "wtf" },
  ];

  return (
    <div className="card-premium flex items-center justify-center gap-2 sm:gap-3 md:gap-4 px-4 py-4 md:py-5 overflow-x-auto">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-gold" />
      {reactions.map((reaction) => (
        <button
          key={reaction.label}
          aria-label={reaction.label}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-2xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/10 hover:scale-110"
          title={reaction.label}
        >
          {reaction.emoji}
        </button>
      ))}
    </div>
  );
};

export default ReactionBar;
