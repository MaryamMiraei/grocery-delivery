interface ITitleProps {
title:string;
subTitle?:string;
}
const Title = ({ title ,subTitle}:ITitleProps) => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-app-text">{title}</h1>
      <p className="mt-1 text-sm text-app-text-light">
        {subTitle}
      </p>
    </div>
  );
};

export default Title