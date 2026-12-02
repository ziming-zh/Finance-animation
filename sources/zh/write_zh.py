# -*- coding: utf-8 -*-
"""Writes zh/narration.json and zh/strings.json (the Chinese narration and stage text). Edit here, then run it."""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))

N = {
 "start": ("做市商缺资本时，资产价格会怎样？", [
  "金融市场里，很多交易的另一边都站着一个做市商：它用自己的资产负债表，从卖方手里买进，再卖给买方。这次只问一个问题：当这些做市商缺资本的时候，它们交易的资产，价格会怎样？"]),
 "immediacy": ("现在就卖，等于付钱请做市商替你等", [
  "先看一笔交易。一只基金今天必须卖出1000万美元的某只股票，可今天想买的人不多。于是它卖给做市商，做市商先把股票接下来，等买家回来再卖出去。",
  "做市商只肯打折接盘：股价从100美元跌到97美元。第二天，买家陆续回来，跌掉的一部分又涨了回来，股价回到99美元。",
  "涨回来的这2美元，就是做市商随时准备接盘的报酬。它是即时性的价格：想马上成交，就得付这笔钱。2007到2009年的危机里，很多市场上这个价格急剧上升，交易员说，流动性蒸发了。"]),
 "two-causes": ("价格下跌有两种原因", [
  "股价为什么跌了3美元？原因可能有两个。第一，做市商不知道基金为什么要卖，说不定它掌握了坏消息。所以做市商会调低对股票价值的估计，这里调低了1美元。",
  "第二，就算完全没有消息，一下子拿着1000万美元的同一只股票，风险也很大，做市商要为承担这份风险收钱。这就是库存部分，这里是2美元。",
  "第二天涨回来的，恰好就是库存部分。危机里，两部分都可能变大。Nagel 的论文《Evaporating Liquidity》要测的，是库存部分涨了多少，又能不能提前预见。"]),
 "dealer": ("预期收益每多一美元，做市商就多买 γ 股", [
  "为了把两部分分开，论文搭了一个小模型。每天有两类交易者下单。流动性交易者买卖是出于自身原因，比如基金要应付赎回。知情交易者能提前一天看到明天的一部分消息，并据此交易。",
  "把他们的订单加起来，就是订单失衡 x。在我们的例子里，x 是负1000万美元：整体来看，市场在卖。",
  "另一边站着做市商。只有价格低于它对股票价值的预期时，它才买，而且买多少和这个差距成正比：预期收益每多一美元，就多买 γ 股。",
  "为什么成正比？对常绝对风险厌恶，也就是 CARA 的投资者来说，如果收益服从正态分布，最优头寸就是预期收益除以风险厌恶系数乘方差。所以 γ 等于风险厌恶系数乘方差的倒数，衡量的是做市商承担风险的能力。股票风险越大，或者做市商资本越少、风控越紧，γ 就越小。"]),
 "impact": ("市场出清把跌幅拆成 φ 和 1/γ 两部分", [
  "现在让做市商站到订单失衡的另一边。市场要出清，做市商就得把失衡全部接下来，所以它买入负 x。公众卖出时，做市商收盘时就背着这笔库存。",
  "做市商认为股票值多少钱？它知道订单流里混着知情和不知情的订单，所以像做回归一样解读订单流：每一美元的失衡，让它对明天消息的估计变动 φ。φ 等于消息和订单流的协方差，除以订单流的方差，所以订单流里知情交易越多，φ 就越大。",
  "让做市商的需求等于负 x，解出价格。跌幅分成两项：φ 乘 x 来自信息，x 除以 γ 来自库存。",
  "在例子里，每一百万美元的失衡，φ 是10美分，γ 的倒数是20美分。所以这笔1000万美元的卖单，让价格因信息跌1美元，因库存跌2美元，正是开头那样的拆分。"]),
 "rebound": ("只有库存部分会涨回来", [
  "再跟着价格走到第二天。因信息跌的那1美元，是做市商对真实消息的最好猜测。平均来说，消息确实会兑现，股票确实少值1美元，所以这部分跌幅会留下来。",
  "因库存跌的那2美元不一样。做市商把股票转手之后，就不需要再为持有它收钱了，这部分折价消失，价格反弹。在模型里，第二天收益唯一能预测的部分，是负 x 除以 γ，这里就是涨2美元。",
  "所以，被卖盘压下去的价格往往会涨回来，被买盘推上去的价格往往会跌回去：收益是负自相关的。这笔预期中的反弹，就是做市商的报酬。如果做市商的承受能力无限大，也就是 γ 无穷大，就根本不需要反弹。"]),
 "per-dollar": ("做市商的收益，是流动性的价格乘以流动性的需求", [
  "这笔反弹，折算到做市商每一美元资本上是多少？论文假设保证金比例是50%，这是美国融资买股票的规定：1000万美元的头寸，做市商自己出一半，其余借来。头寸上约2%的预期收益，折算到资本上就是约4%。",
  "现在看很多只股票，每只都有自己的失衡。失衡越大，反弹越大，头寸也越大，所以预期收益随 x 的平方增长，而资本只随 x 的大小增长。对正态分布的失衡取平均，就得到做市商每一美元资本的收益：根号二π，约等于2.5，乘以 σx 再除以 γ。",
  "可以把它读成价格乘以数量。γ 的倒数是流动性的价格：每一美元的失衡，价格要移动多少，做市商才肯接。σx 是失衡的典型大小，代表对流动性的需求。",
  "危机会让两者一起上升。假设做市商的承受能力减半，γ 的倒数翻倍，变成每一百万美元40美分。同样的卖单会让价格跌5美元，做市商预期涨回4美元，资本收益约8%。与此同时，被迫卖出的投资者更多，σx 也在上升。"]),
 "proxy": ("买入昨天的输家，就复制了做市商的账本", [
  "用这个收益，就能直接衡量流动性的价格。可外人看不到做市商的库存，人人都看得到的，是昨天的收益。昨天比大盘跌得多的股票，多半是被公众卖出的，所以做市商很可能正拿着它。",
  "于是可以构造一个策略：买入昨天的输家，卖出昨天的赢家，每只股票的仓位和它相对大盘的涨跌幅成正比，再缩放成多头一美元、空头一美元。它持有的，大致就是做市商持有的。这就是短期反转策略。",
  "不过它只是一份带噪声的副本。有些股票的涨跌来自消息，背后没有订单失衡，这些股票不会反弹。所以策略的收益，是做市商的收益乘上一个缩小系数 ρ，也就是昨天收益和做市商库存之间的相关系数。只要 ρ 大体稳定，策略收益就会跟着做市商的收益一起涨落。"]),
 "average": ("提供流动性每天赚0.29%，而且没有崩盘损失", [
  "Nagel 在1998到2010年间，每天在美国股票上运行这个策略。平均每天赚0.29%，年化夏普比率9.58，而股市只有0.26。这些收益没有扣除交易成本：它们衡量的是流动性提供者拿到的报酬，不是一个要付买卖价差的外人能赚到的钱。",
  "它也不是对崩盘风险的补偿。收益分布是正偏的，策略最差的三个月仍然赚了2.27%，而股市最差的三个月亏了52%。",
  "两个变体让结论更清楚。成交价会在买价和卖价之间来回跳，这种跳动本身看起来就像反转。改用纳斯达克股票的报价中点，每天仍有0.17%。而整个行业层面的反转几乎不赚钱：做市商吸收的失衡，主要发生在单只股票上。"]),
 "vix": ("流动性的价格随 VIX 一起涨落", [
  "平均数掩盖了它随时间的变化。这是它的三个月滚动平均。1998年对冲基金 LTCM 倒闭时，它冲高；2000到2001年纳斯达克崩盘后，又冲高；到2008年，它超过了1998年的峰值。而就在危机前的2007年，它每天还不到0.2%。",
  "虚线是 VIX：从期权价格推算出的标普500未来30天的波动率，用年化百分比表示，交易员叫它恐慌指数。两条线一起变动，2007年之后尤其明显。",
  "所以市场一动荡，流动性的价格就上升。可是一起变动，还不等于能预测。高收益能不能提前看出来？"]),
 "predict": ("五天前的 VIX 能预测收益", [
  "为了回答这个问题，把每天的反转收益，对五天前的 VIX 做回归。为什么是五天？每天的策略是五个子策略的平均，分别基于过去五天里每一天的收益构建。用第 t 减5天的 VIX，不晚于其中最早的那天收益，这才是真正的预测。",
  "两个控制变量，剔除和做市商承受能力无关的影响。2001年4月之前，美国股价的最小变动单位是十六分之一美元，价差更宽，反转也被放大，所以用一个虚拟变量标出这段时期。还加入了过去四周的大盘收益，因为大盘下跌后反转更强。标准误也允许误差在相邻交易日之间相关。",
  "VIX 要除以250的平方根，换成日度单位，所以一个单位大约是16个 VIX 点。系数是0.22：VIX 每高16个点，预测的收益每天就多0.22%，差不多就是整个0.29%的平均值。"]),
 "robust": ("九个版本里，预测都成立", [
  "这个系数在检验的九个版本里都是正的：不管有没有控制变量，用日度还是月度数据，用成交价、报价中点还是行业组合，都一样。",
  "按天看，只用 VIX 能解释收益方差的7%。按月平均后，加上控制变量的回归能解释56%：平均把每天的噪声抵消了，而可预测的部分跟着 VIX 慢慢变化，留了下来。",
  "就连平时几乎不赚钱的行业反转，在 VIX 为60的时候，每天也能赚约0.19%。"]),
 "sharpe": ("单位风险的收益也上升了", [
  "可光是收益变高，还不能说明做市商在退缩。VIX 高的时候，持有库存本来就更危险，就算做市商承担风险的意愿没变，也会要更多补偿。这种情况下，单位风险的收益，也就是夏普比率，不会变。",
  "反过来，如果做市商因为融资变紧或风控收紧，不愿再承担风险，它就会对每一单位风险要更多补偿，夏普比率就会上升。所以把预期收益写成波动率乘以夏普比率，让两者都随 VIX 变化。",
  "分两步来估计。第一步，用每天收益的绝对值预测当天的波动率，再乘以约1.25，因为对正态变量来说，绝对值的均值约是标准差的0.8倍。第二步，把每天的收益除以预测的波动率，再对 VIX 回归。",
  "三个版本里，夏普比率都随 VIX 上升：VIX 每高一个点，年化夏普比率增加约0.13。做市商提高的是每一单位风险的价格，而不只是因为风险多了才多要钱。"]),
 "nagel-answer": ("流动性蒸发，是因为提供者撤退了", [
  "这就是 Nagel 的答案。2007到2009年间，提供流动性的预期收益比2006年涨了将近十倍，和 VIX 同步。流动性蒸发，部分是因为提供者撤退了：它们承担的每一单位风险，都要更高的价格。",
  "放到我们的例子里，就是危机情形：做市商的承受能力减半，同样1000万美元的卖单，让价格跌5美元，而不是3美元。",
  "做市商为什么会撤退？它们靠借钱持有库存。波动率一跳升，贷方就要更多抵押品，风控也收紧。论文指向的正是这些融资约束和风控约束。要看清它们怎么起作用，得打开做市商的资产负债表。"]),
 "balance-sheet": ("haircut 限制了杠杆，而且随波动率上升", [
  "这是做市商的资产负债表。它用1000万美元的自有资本，持有2亿美元的资产，其余都是借的，主要通过回购，也就是用这些资产本身做抵押的贷款。它的杠杆，资产除以资本，是20倍。",
  "回购的贷方不会按抵押品的全部价值放款，而是留出一个折扣，叫 haircut，这里是5%。所以每一美元资本，最多撑起20美元的资产：haircut 封住了杠杆的上限。前面说的50%保证金，是融资买股票的规定；做市商回购的 haircut 通常小得多。",
  "现在波动率跳升。资产价格跌了2%，做市商的资本少了400万美元，贷方又把 haircut 提高一倍，到10%。资本只剩600万美元，杠杆上限是10倍，做市商最多只能持有6000万美元的资产。它必须在下跌的市场里卖掉1.36亿美元。",
  "这时候，多一美元资本，做市商就能保住10美元原本被迫抛售的资产。对这个做市商来说，一美元不止值一美元。"]),
 "sdf": ("资产价格，按每种情形下一美元值多少来加权", [
  "这引出一个更大的问题。做市商几乎什么资产都交易。如果它们的约束决定了即时性的价格，会不会也决定它们持有的所有资产的平均收益？第二篇论文，Adrian、Etula 和 Muir，用资产定价里的一个工具来检验这一点。",
  "这个工具是随机贴现因子 M，也就是 SDF：在每一种情形下，一美元对定价的投资者值多少。设想两种情形。正常季度，概率0.8，一美元值0.9；紧缩季度，概率0.2，一美元值1.4。两者平均是1，所以现金收益为零。",
  "资产的价格，就是它在各种情形下的收益按 M 加权。设想一只股票，在紧缩时亏18%，那正是做市商抛售它的时候。要让加权后的收益等于价格，它在正常季度就得赚7%。所以它平均每季度比现金多赚2%：这是对它在一美元最值钱时亏钱的补偿。",
  "一般来说，现金收益为零时，预期收益等于 M 与收益的协方差取负号，再除以 M 的均值。在 M 高的时候亏钱的资产，必须给出溢价；在那时赚钱的资产，比如保险，收益可以低一些。"]),
 "whose-m": ("做市商的 M 在融资紧张时最高", [
  "可这是谁的 M？教科书的答案是家庭的：多一美元消费值多少。这要求每个家庭都在每个市场交易、没有成本、时时重新优化。现实中的家庭做不到，家庭版本对平均收益的解释也很差。",
  "做市商离那个理想投资者近得多。它们几乎交易每一类资产，成本低，天天交易，用的模型也在不断更新。所以它们的 M，更有资格充当定价的那个 M。",
  "而且做市商的 M 恰恰在融资紧张时最高，即使它只关心预期利润。刚才的资产负债表就是这样：haircut 一卡住，多一美元就能保住原本要抛售的资产。这个论证来自 Brunnermeier 和 Pedersen 的模型。"]),
 "leverage-sdf": ("做市商杠杆低，说明一美元很值钱", [
  "做市商的 M 无法直接观察，但它留下的痕迹可以。融资一收紧，做市商就被迫降杠杆，就像例子里那样，从20倍降到10倍。所以杠杆低，意味着 M 高。",
  "论文假设了最简单的关系：M 等于 a 减去 b 乘以杠杆的对数。我们的两种情形正好符合：杠杆20倍时 M 是0.9，杠杆10倍时 M 是1.4。",
  "把它代入定价公式。常数 a 在协方差里消掉，两个负号相互抵消。预期收益变成 λ 乘以收益与对数杠杆的协方差，λ 等于 b 除以 M 的均值，所以 λ 是正的。用在我们那只股票上，得到的还是2%。",
  "于是有了预测：做市商降杠杆时表现差的资产有风险，平均必须多赚一些；杠杆风险的价格 λ 为正。而且今天的杠杆已经知道，所以和下季度杠杆的协方差，就等于和杠杆变化量的协方差。要检验的因子，就是对数杠杆的变化。"]),
 "procyclical": ("做市商的杠杆在繁荣时上升，在萧条时下降", [
  "这个预测依赖一个事实：做市商的杠杆必须在坏时候下降。这和杠杆通常的表现相反。一个家庭的资产贬值时，债务不变，净值缩水，杠杆反而上升。",
  "做市商则主动管理资产负债表。它们的杠杆受 haircut 和风控限额约束，市场平静时放松，波动率跳升时收紧。所以资产价格上涨时，做市商借得更多、买得更多，杠杆上升；到了萧条期，它们就卖。按季度看，做市商的资产增长时，杠杆也增长：杠杆是顺周期的。",
  "所以 λ 的符号可以用来区分两类理论。如果做市商受融资约束，像 Brunnermeier 和 Pedersen 的模型那样，杠杆顺周期，λ 为正。如果它们受股本资本约束，像 He 和 Krishnamurthy 的模型那样，坏时候杠杆高，λ 就应该是负的。"]),
 "measure": ("因子是 broker-dealer 杠杆的意外变化", [
  "为了检验，论文用美联储的资金流量表，测算整个美国 broker-dealer 行业的杠杆，从1968到2009年，每季度一个数。之所以从1968年开始，是因为在那之前，这个行业的股本很小甚至为负，杠杆没有意义。比如2010年底，这个行业持有2.075万亿美元的金融资产，负债1.973万亿美元，股本1020亿美元，杠杆约20倍。",
  "杠杆变化很慢，它的水平主要反映过去。真正该被定价的是意外：因子是对数杠杆的季度变化，季节性只用当时已有的数据来剔除。",
  "这个因子的表现，就像做市商的坏消息。做市商资产收缩时它下降，相关系数0.73；市场波动率上升时它下降，相关系数是负0.37；信用利差扩大时也下降，负0.16；它还和金融股同涨同跌，0.18。"]),
 "history": ("做市商杠杆在每次危机中都会骤降", [
  "相关系数说明，这个因子在坏时候下降；它的历史告诉我们是哪些时候。1970年代中期的石油危机、1987年的股灾、2008年雷曼倒闭之后，因子都出现了骤降。每一次，做市商都被迫收缩资产负债表。",
  "这正是我们那个做市商经历过的保证金螺旋。亏损和更高的 haircut 迫使它卖出；卖出压低价格；价格更低，又带来更多亏损和更高的 haircut，于是只能再卖。",
  "但并不是每一次骤降都对得上一场危机。论文指出了一些它解释不了的大幅下跌，比如1994年底那一次。这个因子对它想捕捉的东西，只是一个有噪声的测量，这一点后面会影响它的风险价格有多大。"]),
 "beta": ("检验给每一单位暴露定价：λ 乘以 β", [
  "要检验这个理论，先得把它变成回归。论文把 M 写成一减去 b 乘以杠杆因子 f，f 衡量的是意外变化，均值为零。在我们的两种情形里，b 取0.72，正好还原出 M 等于0.9和1.4。",
  "再看超额收益：借现金买入资产。这在今天不花一分钱，所以它的收益按 M 加权后，平均必须是零，就像我们那只股票一样。把式子展开，预期超额收益就等于 b 乘以收益与因子的协方差。",
  "把这个协方差写成 β 乘以因子的方差。β 是资产收益对因子回归的斜率，也就是它对降杠杆的暴露。于是预期收益等于 λ 乘以 β，其中 λ 等于 b 乘以因子的方差，是每一单位 β 的溢价。它就是前面那个 λ 按这个方差放缩后的结果，所以符号不变。",
  "回到我们的股票：杠杆减半时，对数杠杆下降0.69，股票收益下降25个百分点，从7%变成负18%，所以它的 β 约为0.36。这里 λ 是每季度5.5%，0.36乘以5.5%，正好还原出2%的溢价。检验要估计的，就是这个每单位 β 的溢价 λ。"]),
 "two-pass": ("两步回归：先估每个组合的 β，再估风险价格", [
  "对这个因子的暴露，能不能解释平均收益？取41个组合：25个按规模和账面市值比分组，10个按过去的收益分组，也就是动量，还有6个按期限分组的美国国债。第一步：对每个组合，用它的季度收益对因子回归。斜率就是它的 β，说明做市商降杠杆时它会亏多少。",
  "第二步：在41个组合之间，用平均收益对 β 回归。斜率就是 λ，杠杆风险的价格。截距应该接近零，因为没有暴露的组合不该有溢价。每个组合高出回归线的部分，就是它的定价误差。",
  "为什么不只用经典的25个规模和价值组合？它们的收益大约只由3个共同因子驱动，所以几乎任何和这些因子相关的变量都能拟合它们。加入动量和债券、只用一个因子、并让理论事先确定符号，靠运气通过检验就难得多。"]),
 "result": ("一个杠杆因子给41个组合定价，效果和五个因子相当", [
  "这是第二步的拟合结果。CAPM 只有大盘一个因子，能解释这些组合平均收益差异的10%。Fama–French 三因子在大盘之外，再加上小盘减大盘、价值减成长两个组合，能解释16%。两者的截距都超过每年3%。",
  "杠杆因子单独就能解释77%，截距是0.12%，约等于零。五因子基准在这三个因子之外，再加上动量和收益率曲线的水平，多用四个因子，达到81%。在杠杆之外再加大盘收益，没有任何帮助。",
  "画出来，实际平均收益和预测值沿着对角线排列，动量和债券也一样，而三因子在这些地方偏得很远。有两个组合很突出：过去的赢家，以及最小的成长股，后者每个模型都难以解释。"]),
 "scorecard": ("杠杆因子的定价误差最小", [
  "R平方用一个数概括拟合程度。论文还问：每个模型到底差多远？这就是平均绝对定价误差，也就是 MAPE：组合的实际收益和模型预测之间的平均距离。作为参照，要解释的平均超额收益是每年6.45%。",
  "真正拉开差距的是动量和债券。在动量组合上，三因子平均每年偏差3.75%，杠杆因子是1.79%；在债券上，是1.59%对0.37%。把截距也算进去，因为截距是每个组合都有的偏差，杠杆因子的总偏差1.31%，是六个模型里最低的，比五因子模型的1.66%还低。",
  "第二种检验把偏差平方后加总，每个偏差按它的估计精度加权，用来检验41个偏差是否全为零。数值越低越好：杠杆因子是67.9，五因子是110.2，三因子是167.5。而且它的风险价格是显著的：经过 Shanken 修正，也就是考虑到 β 是估计出来、而不是已知的，t 统计量仍有3.12。",
  "不过，这个检验拒绝了所有模型，杠杆模型也不例外。偏差集中在前面那两个突出的组合上：过去的赢家和小盘成长股。去掉其中任何一个，杠杆模型的 p 值就升到27%或18%，不再被拒绝；五因子模型的 p 值仍然是零。"]),
 "lambda": ("62%的风险价格，是被噪声放大的", [
  "杠杆风险的价格本身，也就是第二步回归的斜率，是每年62%，在各组资产上都差不多：规模与价值组合上56%，规模与动量组合上70%，国债上53%。62%的风险溢价看起来很离谱，但要记住，这个因子不是一个可交易的收益，而且噪声很大。",
  "把因子看成真实信号，加上和任何收益都无关的噪声。噪声不改变协方差，所以拟合效果不变。但它放大了因子的方差，于是每个 β 都变小，而 λ，也就是每单位 β 的收益，按同样的比例变大：大约6倍。",
  "把这一点还原回去，一个跟踪真实信号的组合每年大约赚10%，和常见的因子差不多。同样的噪声也解释了，为什么每个组合对这个因子的时间序列拟合都很弱，而 β 却和平均收益排得很整齐。"]),
 "aem-answer": ("一个杠杆因子，同时给股票和债券定价", [
  "这就是 Adrian、Etula 和 Muir 的答案。做市商的杠杆，衡量的是一美元对它们值多少。融资收紧时，做市商被迫降杠杆，而那正是一美元对它们最值钱的时候。",
  "作为单一因子，做市商杠杆在规模与价值组合上胜过 Fama–French 因子，解释力74%对68%；在国债上胜过收益率曲线的水平因子，85%对78%。在规模与动量组合上，它的解释力不如四因子，51%对84%，但它没有被拒绝，四因子模型却被拒绝了。把41个组合放在一起，它和四五个因子的模型不相上下，风险价格显著，而且在每一组上都差不多。",
  "所以，证据支持这样的理论：做市商的杠杆随融资约束而变动。它也给平均收益一个经济上的解释：一项资产如果恰好在做市商被迫抛售时亏钱，平均来说就得多付一些。"]),
 "takeaways": ("缺资本时，做市商会提高即时性和杠杆风险的价格", [
  "回到开头的问题：做市商缺资本时，价格会怎样？以天为尺度，马上成交变贵了。做市商对承担库存的每一单位风险要价更高，所以提供流动性的收益和它的夏普比率，都随 VIX 上升。",
  "以几十年为尺度，做市商降杠杆时亏钱的资产，平均要支付溢价：只用做市商杠杆的冲击这一个因子，就能给规模、价值、动量和国债组合定价。这个结果仍有争议：后来一项研究改用市值而不是账面值来衡量做市商的资本，得到了相反的符号。",
  "两者来自同一个机制：融资收紧，迫使做市商收缩资产负债表。两篇论文还用了同一个办法，通过看不见的东西留下的痕迹去测量它：用昨天的收益看做市商的库存，用杠杆看一美元对做市商值多少。"]),
}

S = {
 # acts, rail, opening
 "The question": "问题", "The price of immediacy": "即时性的价格", "Measuring it": "测量它",
 "From one price to all prices": "从一个价格到所有价格", "Testing the leverage factor": "检验杠杆因子", "The answer": "答案",
 "Question": "问题", "Immediacy": "即时性", "Evidence": "证据", "Theory": "理论", "Test": "检验", "Answer": "答案",
 "When dealers run short": "做市商缺资本时，", "of capital, what happens": "资产价格", "to prices?": "会怎样？",
 # the price chart and the split
 "before": "之前", "sale day": "卖出当天", "next day": "第二天", "the dealer's pay": "做市商的报酬",
 "information: −$": "信息：−$", "the seller may know bad news": "卖方可能知道坏消息",
 "inventory: −$": "库存：−$", "pay for carrying the risk": "承担风险的报酬",
 "fund": "基金", "has to sell $": "今天必须卖 $", "m today": "m", "m of stock": "m 股票", "dealer": "做市商",
 "buys and holds": "买入并持有", "buyers": "买家", "return the next day": "第二天回来",
 "price of immediacy": "即时性的价格", "what trading now costs": "马上成交的代价", "2007–09: rose sharply": "2007–09：急剧上升",
 "Nagel (2012): how much": "Nagel (2012)：这部分", "did this part rise?": "涨了多少？",
 # the model
 "order imbalance": "订单失衡", "dealer buys": "做市商买入", "γ × (expected value − price)": "γ × (预期价值 − 价格)",
 "liquidity traders": "流动性交易者", "trade for their own reasons: z": "出于自身原因交易：z",
 "informed traders": "知情交易者", "see news a day early: y": "提前一天看到消息：y", "here: x = −$": "这里：x = −$",
 "(risk aversion × variance)": "(风险厌恶 × 方差)", "capacity to bear risk": "承担风险的能力",
 "smaller when risk ↑ or capital ↓": "风险 ↑ 或资本 ↓ 时变小",
 "market clears:": "市场出清：", "dealer buys −x": "做市商买入 −x",
 "dealer's estimate of the news = φ · x": "做市商对消息的估计 = φ · x", "φ = Cov(news, x) ÷ Var(x)": "φ = Cov(消息, x) ÷ Var(x)",
 "larger when more of the flow is informed": "知情订单越多，φ 越大",
 "information": "信息", "inventory": "库存",
 "value: −$": "价值：−$", " stays": " 留下", "next day: E[return] = −x ÷ γ": "第二天：E[收益] = −x ÷ γ", "here: +$": "这里：+$",
 "returns: negatively autocorrelated": "收益：负自相关", "γ → ∞: no rebound": "γ → ∞：没有反弹",
 # per dollar of capital
 "position: $": "头寸：$", "capital $": "资本 $", "borrowed $": "借入 $",
 "gain ≈ ": "头寸收益 ≈ ", "% of the position": "%", "crisis: gain ≈ ": "危机：头寸收益 ≈ ", "on the capital: ≈ ": "资本收益 ≈ ",
 "return per $ of capital  →  √(2π) · σ_{x} ÷ γ": "每 $1 资本的收益  →  √(2π) · σ_{x} ÷ γ",
 "gain grows with x², capital with |x|; for a normal x, E|x| ≈ ": "收益随 x² 增长，资本随 |x| 增长；x 服从正态时 E|x| ≈ ",
 "price of liquidity: 1 ÷ γ": "流动性的价格：1 ÷ γ", "price move per $ of imbalance": "每 $1 失衡带来的价格变动",
 "demand for liquidity: σx": "流动性的需求：σx", "typical size of imbalances": "失衡的典型大小",
 "crisis: ×2 → $": "危机：×2 → $", " per $1m": " / $1m", "crisis: ↑": "危机：↑",
 # the reversal strategy
 "yesterday: each stock's return minus the market's": "昨天：每只股票的收益减去大盘收益",
 "dealers' inventory: not visible": "做市商的库存：看不到", "reversal strategy: buy losers, sell winners": "反转策略：买输家，卖赢家",
 "in total: $1 long, $1 short": "合计：多头 $1，空头 $1", "news": "消息",
 "dashed outline: dealers' inventory": "虚线框：做市商的库存",
 "reversal return  →  ρ × dealers' return": "反转收益  →  ρ × 做市商收益",
 # Nagel's evidence
 "average return, % a day": "平均收益，%/天", "stocks:": "股票：", "trade prices": "成交价", "Nasdaq:": "纳斯达克：",
 "quote midpoints": "报价中点", "industry": "行业", "portfolios": "组合", "stock": "股票", "market": "大盘", "Sharpe ": "夏普 ",
 "worst three months": "最差的三个月", "strategy +": "策略 +", "market −": "大盘 −",
 "Nagel (2012), Table 1 · 1998–2010 · before trading costs": "Nagel (2012) 表1 · 1998–2010 · 未扣交易成本",
 "% a day": "%/天", "Nasdaq crash": "纳斯达克崩盘", "2007: below 0.2%": "2007：低于 0.2%",
 "redrawn from Nagel (2012), Fig. 1 · three-month averages · approximate": "据 Nagel (2012) 图1 重画 · 三个月平均 · 近似",
 "a forecast?": "能预测吗？", "VIX taken here": "在这里取 VIX",
 "day t's strategy: the average of five, each built on one day's returns": "第 t 天的策略：五个子策略的平均，各用一天的收益构建",
 "L^{R}_{t} = a + b · VIX_{t−5} ÷ √250 + controls": "L^{R}_{t} = a + b · VIX_{t−5} ÷ √250 + 控制变量",
 "pre-April 2001 dummy": "2001年4月前的虚拟变量", "prices moved in sixteenths of a dollar": "最小价位是十六分之一美元",
 "past four weeks' market return": "过去四周的大盘收益", "reversals are stronger after falls": "大盘下跌后反转更强",
 "Newey–West standard errors": "Newey–West 标准误", "errors correlated across days": "误差在相邻交易日之间相关",
 "per unit: √250 ≈ ": "每单位：√250 ≈ ", " VIX points": " 个 VIX 点", " VIX points: +": " 个 VIX 点：+", "average: ": "平均：",
 "VIX coefficient, ±2 standard errors": "VIX 系数，±2 个标准误", "share of variance explained": "能解释的方差比例",
 "daily": "日度", "monthly": "月度", "VIX only": "只有 VIX", "+ controls": "+ 控制变量", "industries": "行业组合", "industries, VIX ": "行业组合，VIX ",
 "(A) only the risk rises": "(A) 只是风险上升", "(B) the price of risk rises": "(B) 风险的价格上升",
 "volatility": "波动率", "Sharpe ratio": "夏普比率", "calm": "平静", "turmoil": "动荡",
 "volatility × Sharpe ratio": "波动率 × 夏普比率", "1 · volatility": "1 · 波动率", "regress ": "把 ",
 " × |return| on the VIX": " × |收益| 对 VIX 回归", "for a normal x: E|x| ≈ ": "x 服从正态：E|x| ≈ ",
 "2 · Sharpe ratio": "2 · 夏普比率", "regress return ÷ volatility on the VIX": "把收益 ÷ 波动率对 VIX 回归",
 "trade": "成交价", "midquote": "报价中点", "Sharpe ratio per VIX point": "每个 VIX 点带来的夏普比率", " Sharpe per VIX point": " 夏普 / VIX 点",
 "expected reversal return": "预期反转收益", "normal: $": "正常：$",
 "funding and risk": "融资约束", "constraints": "和风控约束", "lenders want more collateral": "贷方要更多抵押品",
 # the balance sheet
 "assets": "资产", "debt": "负债", "leverage = ": "杠杆 = ", "max leverage 1 ÷ ": "杠杆上限 1 ÷ ", "prices −": "价格 −",
 "%, haircut ": "%，haircut ", "m, max leverage ": "m，杠杆上限 ", "assets allowed: $": "可持有资产：$",
 "must sell $": "必须卖掉 $", "leverage ≤ ": "杠杆 ≤ ",
 "$1 of capital keeps $": "$1 资本保住 $", " of assets": " 资产", "a dollar is worth more than a dollar": "一美元不止值一美元",
 # the stochastic discount factor
 "dealers": "做市商", "stocks": "股票", "corporate bonds": "公司债", "Treasuries": "美国国债", "average returns?": "平均收益？",
 "normal quarter": "正常季度", "squeeze": "紧缩", "probability": "概率", "value of $1: M": "$1 值多少：M",
 "average M = ": "M 的均值 = ", ": cash earns 0": "：现金收益为 0", "stock's return": "股票收益", "average return: ": "平均收益：",
 "households": "家庭", "trade in every market": "在每个市场交易", "no trading costs": "没有交易成本",
 "re-optimize all the time": "时时重新优化", "fits average returns poorly": "对平均收益解释很差",
 "nearly every asset class": "几乎每类资产", "low cost, every day": "成本低，天天交易", "models updated continuously": "模型持续更新",
 "normal ": "正常 ", "squeeze ": "紧缩 ", "a dealer's M": "做市商的 M", "haircut binds:": "haircut 卡住时：", "$1 keeps $": "$1 保住 $",
 "dealer leverage (log scale)": "做市商杠杆（对数刻度）", "normal: ": "正常：", "squeeze: ": "紧缩：",
 "M = a − b · ln(leverage)": "M = a − b · ln(杠杆)", "our stock: λ · Cov = ": "我们的股票：λ · Cov = ", "%, as before": "%，和前面一样",
 "λ > 0: assets that lose when": "λ > 0：做市商降杠杆时", "dealers delever pay more": "亏钱的资产要多付",
 "the factor to test: Δ ln(leverage)": "待检验的因子：Δ ln(杠杆)",
 # procyclical leverage
 "households_": "家庭", "broker-dealers": "broker-dealer", "asset growth →": "资产增长 →", "leverage growth ↑": "杠杆增长 ↑",
 "assets ↓ ⇒ leverage ↑": "资产 ↓ ⇒ 杠杆 ↑", "assets ↑ ⇒ leverage ↑: procyclical": "资产 ↑ ⇒ 杠杆 ↑：顺周期",
 "schematic, after Adrian, Etula & Muir (2014), Fig. 3": "示意图，参照 Adrian, Etula & Muir (2014) 图3",
 "funding constraint (Brunnermeier–Pedersen)": "融资约束（Brunnermeier–Pedersen）", "procyclical": "顺周期",
 "equity capital (He–Krishnamurthy)": "股本资本约束（He–Krishnamurthy）", "countercyclical": "逆周期",
 # the test
 "US broker-dealers, end of 2010": "美国 broker-dealer，2010年底", "liabilities": "负债", "equity $": "股本 $",
 "Flow of Funds, via Adrian, Etula & Muir (2014), Table I": "资金流量表，引自 Adrian, Etula & Muir (2014) 表I",
 "LevFac_{t} = Δ ln(leverage_{t})": "LevFac_{t} = Δ ln(杠杆_{t})",
 "quarterly · seasonal effects removed with past data only": "季度数据 · 只用过去的数据剔除季节性",
 "dealer asset growth": "做市商资产增长", "market volatility": "市场波动率", "credit spread (Baa − Aaa)": "信用利差（Baa − Aaa）",
 "financial stocks' return": "金融股收益", "correlation with the factor": "与因子的相关系数",
 "25 size × book-to-market": "25 个规模 × 账面市值比", "10 momentum": "10 个动量", "6 Treasuries": "6 个美国国债",
 "leverage factor →": "杠杆因子 →", "portfolio return": "组合收益", "1st pass · over time, one portfolio": "第一步 · 单个组合，按时间",
 "slope = β": "斜率 = β", "leverage beta →": "杠杆 β →", "average return": "平均收益", "2nd pass · across portfolios": "第二步 · 跨组合",
 "pricing error": "定价误差", "slope = λ": "斜率 = λ", "intercept ≈ 0?": "截距 ≈ 0？",
 "25 portfolios ≈ 3 factors": "25 个组合 ≈ 3 个因子", "easy to fit": "容易拟合", "+ momentum, + bonds": "+ 动量，+ 债券",
 "harder to fit": "更难拟合", "one factor, sign set by theory": "一个因子，符号由理论定", "less room for luck": "运气的空间更小",
 "share of average-return differences explained (adj. R²)": "能解释的平均收益差异（adj. R²）", "intercept ": "截距 ",
 "5 factors": "5 因子", "leverage": "杠杆", "leverage + market": "杠杆 + 大盘",
 "predicted, % a year": "预测值，%/年", "realized": "实际值", "Mom 10 (past winners)": "Mom 10（过去的赢家）",
 "S1B1 (small growth)": "S1B1（小盘成长股）", "schematic, after Adrian, Etula & Muir (2014), Fig. 1": "示意图，参照 Adrian, Etula & Muir (2014) 图1",
 "price of leverage risk λ, % a year": "杠杆风险的价格 λ，%/年", "all 41": "全部 41 个", "size–value": "规模–价值",
 "size–momentum": "规模–动量", "factor = signal + noise": "因子 = 信号 + 噪声", "covariances with returns: unchanged": "与收益的协方差：不变",
 "Var(factor) ≈ ": "Var(因子) ≈ ", " × Var(signal)": " × Var(信号)", "% a year": "%/年", "for a portfolio that tracks the signal": "跟踪信号的组合",
 # the factor's history, betas, the scorecard, AEM's answer
 "the leverage factor, standardized, 1968–2009": "杠杆因子（标准化），1968–2009", "oil crisis": "石油危机", "1987 crash": "1987 股灾",
 "after Lehman, 2008": "雷曼倒闭后，2008", "schematic, after Adrian, Etula & Muir (2014), Fig. 2": "示意图，参照 Adrian, Etula & Muir (2014) 图2",
 "the margin spiral": "保证金螺旋", "losses, higher haircuts": "亏损，haircut 提高", "forced sales": "被迫抛售", "prices fall": "价格下跌",
 "1994: no crisis?": "1994：没有危机？", "the factor is noisy": "因子有噪声", "this will matter for the price of risk": "这会影响风险价格",
 "f: the leverage factor, a surprise with mean 0": "f：杠杆因子，均值为 0 的意外变化", "normal": "正常",
 "an excess return costs nothing today:": "超额收益今天不花钱：", "β: the slope of the return on f, its exposure": "β：收益对 f 的斜率，即暴露",
 "λ = b · Var(f): the premium per unit of β": "λ = b · Var(f)：每单位 β 的溢价", "% a quarter": "%/季度",
 "average excess return to explain: ": "要解释的平均超额收益：", "lev. + market": "杠杆 + 大盘", "mean absolute error": "平均绝对误差",
 "momentum": "动量", "bonds": "债券", "total, with intercept": "总计（含截距）", "χ² of the misses": "误差的 χ²", "λ: Shanken t = ": "λ：Shanken t = ",
 ", significant": "，显著", "average of": "平均", "|actual − predicted|": "|实际 − 预测|", "squared misses,": "误差平方",
 "weighted by precision": "按精度加权", "χ² p-value, %": "χ² p 值，%", "drop S1B1": "去掉 S1B1", "drop Mom 10": "去掉 Mom 10", "drop both": "两个都去掉",
 "below 5%: rejected": "低于 5%：拒绝", "yield-curve level": "收益率曲线水平",
 "funding tightens": "融资收紧", "dealers are forced to delever": "做市商被迫降杠杆", "a dollar is worth most to them": "一美元对它们最值钱",
 "low leverage ⇔ high M: leverage measures dealers' M": "杠杆低 ⇔ M 高：杠杆衡量做市商的 M",
 "adj. R² by group: leverage alone (blue) vs. the benchmark (grey)": "各组的 adj. R²：单用杠杆（蓝）对比基准（灰）",
 "all 41: as good as 4–5 factors": "全部 41 个：不输 4–5 个因子", " for five factors": "（五因子）",
 "λ significant, similar on every group": "λ 显著，各组相近", "funding-constraint theories fit": "符合融资约束理论",
 "average returns: pay for losing": "平均收益：补偿", "just as dealers must sell": "在做市商被迫抛售时亏钱",
 # takeaways
 "Short of capital, dealers charge more for immediacy.": "缺资本时，做市商对即时性要价更高。",
 "Reversal returns and their Sharpe ratios rise with the VIX.": "反转收益和它的夏普比率都随 VIX 上升。",
 "Assets that lose when dealers delever pay a premium.": "做市商降杠杆时亏钱的资产，要支付溢价。",
 "One leverage factor prices stocks and bonds; its sign is debated.": "一个杠杆因子给股票和债券定价；符号仍有争议。",
 "One mechanism: tight funding shrinks balance sheets.": "同一个机制：融资收紧，资产负债表收缩。",
 "Seen through traces: yesterday's returns, dealer leverage.": "从痕迹去测：昨天的收益，做市商的杠杆。",
}
S.pop("households_")

TITLE = "做市商缺资本时，资产价格会怎样？"
RAW = [
 ["<title>Dealers' capital and asset prices</title>", "<title>做市商的资本与资产价格</title>"],
 ['<a href="/">← home</a>', '<a href="/">← 主页</a>'],
 ['<span class="date">December 2026</span>', '<span class="date">2026 年 12 月</span>'],
 ['aria-label="When dealers run short of capital, what happens to prices? An animated story"', f'aria-label="{TITLE}动画讲解"'],
]
META = {
 "description": "做市商缺资本时，马上成交会变贵，而做市商降杠杆时亏钱的资产要支付溢价：一步步讲清 Nagel (2012) 和 Adrian, Etula & Muir (2014)。",
 "og:title": TITLE,
 "og:description": "做市商缺资本时，马上成交会变贵，而做市商降杠杆时亏钱的资产要支付溢价：一步步讲清 Nagel (2012) 和 Adrian, Etula & Muir (2014)。",
}
json.dump({k: {"title": t, "steps": st} for k, (t, st) in N.items()}, open(os.path.join(HERE, "narration.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump({"strings": S, "raw": RAW, "meta": META}, open(os.path.join(HERE, "strings.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(len(N), "scenes,", sum(len(v[1]) for v in N.values()), "steps,", len(S), "strings")
