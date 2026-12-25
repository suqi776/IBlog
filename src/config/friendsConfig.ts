import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

// 可以在src/content/spec/friends.md中编写友链页面下方的自定义内容

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// 是否显示底部自定义内容（friends.mdx 中的内容）
	showCustomContent: true,

	// 是否显示评论区，需要先在commentConfig.ts启用评论系统
	showComment: true,

	// 是否开启随机排序配置，如果开启，就会忽略权重，构建时进行一次随机排序
	randomizeSort: false,
};

// 友链配置
export const friendsConfig: FriendLink[] = [
	{
		title: "Firefly Docs",
		imgurl: "https://docs-firefly.cuteleaf.cn/logo.png",
		desc: "Firefly主题模板文档",
		siteurl: "https://docs-firefly.cuteleaf.cn",
		tags: ["Docs"],
		weight: 9,
		enabled: true,
	},
	{
    	title: "周润发",
    	siteurl: " https://blog.zrf.me",
    	imgurl: "https://blog.zrf.me/img/logo.webp",
    	desc: "收录开源，好用的互联网项目",
		tags: ["Blog"],
    	weight: 5,
    	enabled: true
	},
	{
		title: "Elykia",
		siteurl: "https://blog.elykia.cn/",
		imgurl: "https://bu.dusays.com/2024/10/25/671b2438203a6.gif",
		desc: "致以无暇之人",
		tags: ["Blog"],
		weight: 5,
		enabled: true
	},
	{
		title: "xyx404",
		siteurl: "https://xyx404.github.io/us.kg",
		imgurl: "https://fastly.jsdelivr.net/npm/xyx404blogphoto@1.2.23/avatar.webp",
		desc: "在努力和摆烂中选择了努力摆烂AWA",
		tags: ["Blog"],
		weight: 5,
		enabled: true
	}
];

// 获取启用的友链并进行排序
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
