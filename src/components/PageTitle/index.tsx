type PageTitleProps = {
  title: string;
};

function PageTitle({ title }: PageTitleProps) {
  return <h1>{title}</h1>;
}

export default PageTitle;
