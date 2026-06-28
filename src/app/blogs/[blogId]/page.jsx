const blogs = [
    {
        "id": 1,
        "title": "The Future of Artificial Intelligence",
        "author": "John Doe",
        "date": "2026-04-10",
        "tags": ["AI", "Technology", "Future"],
        "content": "Artificial Intelligence is rapidly evolving and shaping the future of industries worldwide. From healthcare to finance, AI is transforming how we live and work."
    },
    {
        "id": 2,
        "title": "Top 10 Travel Destinations in 2026",
        "author": "Jane Smith",
        "date": "2026-03-25",
        "tags": ["Travel", "Lifestyle", "Adventure"],
        "content": "Looking for your next adventure? Here are the top 10 travel destinations you should consider in 2026 for unforgettable experiences."
    },
    {
        "id": 3,
        "title": "Healthy Eating: A Beginner’s Guide",
        "author": "Michael Lee",
        "date": "2026-02-18",
        "tags": ["Health", "Food", "Wellness"],
        "content": "Healthy eating doesn't have to be complicated. This guide will help you understand the basics of nutrition and how to build better eating habits."
    },
    {
        "id": 4,
        "title": "Getting Started with Web Development",
        "author": "Emily Davis",
        "date": "2026-01-30",
        "tags": ["Programming", "Web Development", "JavaScript"],
        "content": "Web development is an exciting field with endless opportunities. Learn the basics of HTML, CSS, and JavaScript to kickstart your journey."
    }
]

const BlogDetailPage = async ({ params }) => {
    const { blogId } = await params;
    const blog = blogs.find(blog => blog.id === parseInt(blogId))
    console.log('show me params', blog)
    return (
        <div>

            {blog && <div>

                <h2 className='text-orange-300 text-3xl'>{blog.title}</h2>
                <p>{blog.content}</p>
            </div>}
        </div>
    );
};

export default BlogDetailPage;