
const blog = ({blog}) => {
  const {image,date,title,description,views} = blog
  return (
    <div>
      <article  className="flex flex-col hover:border-yellow-400 hover:border-2 bg-gray-800 dark:bg-gray-50 text-white">
				<a >
					<img alt="" className="object-cover w-full h-52 dark:bg-gray-500" src={image} />
				</a>
				<div className="flex flex-col flex-1 p-6">
					<a rel="noopener noreferrer" href="#" aria-label="Te nulla oportere reprimique his dolorum"></a>
					<a rel="noopener noreferrer" href="#" className="text-xs tracking-wider uppercase hover:underline text-violet-600 ">{title}</a>
					<h3 className="flex-1 py-2 text-lg font-semibold leading-snug">{description.slice(0,100)}...</h3>
					<div className="flex flex-wrap justify-between pt-3 space-x-2 text-xs text-yellow-400">
						<span>{date}</span>
						<span>{views}K views</span>
					</div>
				</div>
			</article>
    </div>
  );
};

export default blog;