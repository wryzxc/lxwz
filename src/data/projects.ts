export interface Project {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  background: string;
  difficulty: "入门" | "进阶" | "高级";
  skills: string[];
  imageUrl: string;
  dataset: {
    csv: string;
    json: string;
  };
  answer: string;
  businessInsight: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "电商销售数据质检审计",
    titleEn: "E-commerce Sales Data QA Audit",
    description: "对电商销售数据进行完整的质量审计流程，包括缺失值处理、异常值检测与数据标准化。",
    background: "某电商平台在季度财报前夕，需要对 Q3 销售数据进行质量审计，以确保财报数据的准确性。数据中存在缺失订单金额、异常退货数量和格式不统一的日期字段。",
    difficulty: "入门",
    skills: ["缺失值处理", "IQR 异常检测", "Z-Score", "数据标准化", "MinMaxScaler"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=640&h=360&fit=crop",
    dataset: {
      csv: `order_id,product_name,category,quantity,unit_price,total_amount,order_date,return_count
1001,无线鼠标,电子产品,2,89.90,179.80,2024-07-01,0
1002,机械键盘,电子产品,1,,599.00,2024-07-01,1
1003,USB 数据线,配件,5,15.00,75.00,2024/07/02,0
1004,显示器,电子产品,1,2499.00,2499.00,2024-07-02,0
1005,鼠标垫,配件,3,29.90,,2024-07-03,99
1006,,电子产品,1,199.00,199.00,2024-07-03,0
1007,耳机,配件,2,399.00,798.00,2024.07.04,1
1008,笔记本,电子产品,-1,5999.00,-5999.00,2024-07-04,0`,
      json: `[
  {"order_id": 1001, "product_name": "无线鼠标", "category": "电子产品", "quantity": 2, "unit_price": 89.90, "total_amount": 179.80, "order_date": "2024-07-01", "return_count": 0},
  {"order_id": 1002, "product_name": "机械键盘", "category": "电子产品", "quantity": 1, "unit_price": null, "total_amount": 599.00, "order_date": "2024-07-01", "return_count": 1},
  {"order_id": 1003, "product_name": "USB数据线", "category": "配件", "quantity": 5, "unit_price": 15.00, "total_amount": 75.00, "order_date": "2024/07/02", "return_count": 0},
  {"order_id": 1005, "product_name": "鼠标垫", "category": "配件", "quantity": 3, "unit_price": 29.90, "total_amount": null, "order_date": "2024-07-03", "return_count": 99}
]`
    },
    answer: `import pandas as pd
import numpy as np
from scipy import stats

# 1. 加载数据
df = pd.read_csv('sales_data.csv')

# 2. 缺失值处理
# 查看缺失情况
print(df.isnull().sum())

# 数值列用中位数填充
df['unit_price'].fillna(df['unit_price'].median(), inplace=True)
df['total_amount'].fillna(df['quantity'] * df['unit_price'], inplace=True)

# 分类列用众数填充
df['product_name'].fillna(df['product_name'].mode()[0], inplace=True)

# 3. IQR 异常值检测
Q1 = df['return_count'].quantile(0.25)
Q3 = df['return_count'].quantile(0.75)
IQR = Q3 - Q1
lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR
outliers_iqr = df[(df['return_count'] < lower_bound) | (df['return_count'] > upper_bound)]
print(f"IQR 检测异常值: {len(outliers_iqr)} 条")

# 4. Z-Score 异常值检测
z_scores = np.abs(stats.zscore(df['quantity']))
outliers_z = df[z_scores > 3]

# 5. 日期标准化
df['order_date'] = pd.to_datetime(df['order_date'], format='mixed')

# 6. 删除负数数量的异常记录
df = df[df['quantity'] > 0]`,
    businessInsight: "数据质检是数据分析的第一步。缺失值可能来自系统故障或用户未填写，需要根据业务逻辑选择填充策略。IQR 方法对偏态分布鲁棒，Z-Score 对正态分布有效。日期格式统一是数据合并的前提条件。"
  },
  {
    id: 2,
    title: "基于购物车的复购行为与商品关联预测",
    titleEn: "Shopping Cart Repeat Purchase Analysis",
    description: "通过 groupby 聚合与特征构造，分析用户复购行为并预测商品关联购买概率。",
    background: "某生鲜电商平台希望提升用户复购率。通过分析用户购物车数据，识别高频复购商品组合，为精准推荐和促销活动提供数据支撑。",
    difficulty: "入门",
    skills: ["groupby 聚合", "特征构造", "复购率计算", "关联分析", "pivot_table"],
    imageUrl: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=640&h=360&fit=crop",
    dataset: {
      csv: `user_id,product_name,category,purchase_date,quantity,price,is_repeat
U001,有机鸡蛋,生鲜,2024-01-05,2,29.9,False
U001,有机鸡蛋,生鲜,2024-01-19,2,29.9,True
U001,全麦面包,烘焙,2024-01-05,1,18.5,False
U001,全麦面包,烘焙,2024-01-22,1,18.5,True
U002,进口牛奶,乳品,2024-01-03,3,45.0,False
U002,进口牛奶,乳品,2024-01-17,3,45.0,True
U002,希腊酸奶,乳品,2024-01-10,2,35.8,False
U003,三文鱼,海鲜,2024-01-08,1,89.0,False
U003,三文鱼,海鲜,2024-01-22,1,89.0,True
U003,虾仁,海鲜,2024-01-08,1,55.0,False`,
      json: `[
  {"user_id": "U001", "product_name": "有机鸡蛋", "category": "生鲜", "purchase_date": "2024-01-05", "quantity": 2, "price": 29.9, "is_repeat": false},
  {"user_id": "U001", "product_name": "有机鸡蛋", "category": "生鲜", "purchase_date": "2024-01-19", "quantity": 2, "price": 29.9, "is_repeat": true},
  {"user_id": "U002", "product_name": "进口牛奶", "category": "乳品", "purchase_date": "2024-01-03", "quantity": 3, "price": 45.0, "is_repeat": false}
]`
    },
    answer: `import pandas as pd
import numpy as np

df = pd.read_csv('cart_data.csv')
df['purchase_date'] = pd.to_datetime(df['purchase_date'])

# 1. 用户维度聚合
user_stats = df.groupby('user_id').agg(
    total_orders=('product_name', 'count'),
    unique_products=('product_name', 'nunique'),
    total_spent=('price', lambda x: (x * df.loc[x.index, 'quantity']).sum()),
    repeat_rate=('is_repeat', 'mean'),
    avg_order_interval=('purchase_date', lambda x: (x.max() - x.min()).days / max(x.nunique() - 1, 1))
).reset_index()

# 2. 商品复购率
product_repeat = df.groupby('product_name').agg(
    total_purchases=('user_id', 'count'),
    repeat_purchases=('is_repeat', 'sum'),
    unique_buyers=('user_id', 'nunique')
).reset_index()
product_repeat['repeat_rate'] = product_repeat['repeat_purchases'] / product_repeat['total_purchases']

# 3. 商品关联分析 (共同购买矩阵)
cart_pairs = df.groupby(['user_id', 'purchase_date'])['product_name'].apply(list).reset_index()
# 构建共现矩阵...

# 4. 复购预测特征
df['days_since_first'] = (df['purchase_date'] - df['purchase_date'].min()).dt.days
df['is_weekend'] = df['purchase_date'].dt.dayofweek >= 5`,
    businessInsight: "复购率是电商核心指标。生鲜品类天然具有高频复购特征，通过识别复购周期可以优化补货提醒推送时机。商品关联分析（购物篮分析）可用于 '猜你喜欢' 和凑单推荐，提升客单价。"
  },
  {
    id: 3,
    title: "RFM 模型与用户价值聚类分层",
    titleEn: "RFM Customer Segmentation",
    description: "构建 RFM 模型，使用 KMeans 聚类对用户进行价值分层，识别高价值客户群体。",
    background: "某在线教育平台需要对 5000+ 注册用户进行精细化运营。传统的 RFM 模型（Recency, Frequency, Monetary）结合机器学习聚类，可以更精准地识别用户价值层级。",
    difficulty: "进阶",
    skills: ["RFM 建模", "KMeans 聚类", "StandardScaler", "PCA 降维", "轮廓系数"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=640&h=360&fit=crop",
    dataset: {
      csv: `user_id,signup_date,last_purchase,purchase_count,total_spent,course_completions
U1001,2023-01-15,2024-06-20,12,3580.00,8
U1002,2023-03-22,2024-01-05,3,890.00,1
U1003,2023-06-10,2024-07-01,25,8900.00,20
U1004,2023-02-28,2023-08-15,1,299.00,0
U1005,2023-09-01,2024-06-30,18,5200.00,15
U1006,2023-04-18,2024-03-10,7,2100.00,5
U1007,2023-11-05,2024-07-10,30,12000.00,28
U1008,2023-07-20,2023-12-01,2,598.00,1`,
      json: `[
  {"user_id": "U1001", "signup_date": "2023-01-15", "last_purchase": "2024-06-20", "purchase_count": 12, "total_spent": 3580.00, "course_completions": 8},
  {"user_id": "U1003", "signup_date": "2023-06-10", "last_purchase": "2024-07-01", "purchase_count": 25, "total_spent": 8900.00, "course_completions": 20}
]`
    },
    answer: `import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.metrics import silhouette_score

df = pd.read_csv('user_data.csv')
analysis_date = pd.Timestamp('2024-07-15')

# 1. 构建 RFM 指标
df['last_purchase'] = pd.to_datetime(df['last_purchase'])
df['recency'] = (analysis_date - df['last_purchase']).dt.days
df['frequency'] = df['purchase_count']
df['monetary'] = df['total_spent']

rfm = df[['user_id', 'recency', 'frequency', 'monetary']].copy()

# 2. 标准化
scaler = StandardScaler()
rfm_scaled = scaler.fit_transform(rfm[['recency', 'frequency', 'monetary']])

# 3. 最佳 K 值选择 (肘部法则)
inertias = []
for k in range(2, 8):
    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
    kmeans.fit(rfm_scaled)
    inertias.append(kmeans.inertia_)

# 4. 聚类 (假设 K=4)
kmeans = KMeans(n_clusters=4, random_state=42, n_init=10)
rfm['cluster'] = kmeans.fit_predict(rfm_scaled)

# 5. PCA 降维可视化
pca = PCA(n_components=2)
rfm_2d = pca.fit_transform(rfm_scaled)
rfm['pca1'], rfm['pca2'] = rfm_2d[:, 0], rfm_2d[:, 1]

# 6. 聚类轮廓系数
score = silhouette_score(rfm_scaled, rfm['cluster'])
print(f"轮廓系数: {score:.3f}")

# 7. 用户分层命名
cluster_stats = rfm.groupby('cluster').mean()
# 根据 R/F/M 均值命名: 高价值、潜力、一般、流失`,
    businessInsight: "RFM 模型是用户分层的经典方法。Recency 反映活跃度，Frequency 反映忠诚度，Monetary 反映贡献度。结合 KMeans 聚类可自动发现用户群体，避免人为分箱的主观性。高价值用户（近+频+高消费）应重点维护，流失用户（远+低频）需要召回策略。"
  },
  {
    id: 4,
    title: "AIGC 训练语料库去偏与去噪",
    titleEn: "AI Training Corpus De-biasing",
    description: "对 AIGC 训练语料进行文本清洗、去重与数据平衡，确保训练数据质量。",
    background: "某 AI 公司准备训练行业大模型，但收集到的 10 万条语料存在大量重复内容、HTML 标签残留、中英文混杂不均等问题。需要对语料进行系统化清洗与去偏处理。",
    difficulty: "进阶",
    skills: [".str 文本清洗", "正则表达式", "去重策略", "数据平衡", "文本长度分析"],
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=640&h=360&fit=crop",
    dataset: {
      csv: `corpus_id,text,source,language,token_count
C001,<p>机器学习是一种人工智能的分支</p>,web_zh,zh,15
C002,Machine learning is a subset of AI,web_en,en,8
C003,<div>深度学习使用神经网络</div><script>alert(1)</script>,web_zh,zh,12
C004,机器学习是一种人工智能的分支,web_zh_dup,zh,15
C005,"",web_empty,unknown,0
C006,The   quick   brown   fox,web_en,en,5
C007,Résumé parsing with NLP techniques,web_en,en,5
C008,  数据清洗是NLP的重要步骤  ,web_zh,zh,12
C009,重复文本内容重复文本内容重复文本内容,spam_zh,zh,18
C010,"""""""""""""""""""",spam_noise,unknown,0`,
      json: `[
  {"corpus_id": "C001", "text": "<p>机器学习是一种人工智能的分支</p>", "source": "web_zh", "language": "zh", "token_count": 15},
  {"corpus_id": "C003", "text": "<div>深度学习使用神经网络</div><script>alert(1)</script>", "source": "web_zh", "language": "zh", "token_count": 12}
]`
    },
    answer: `import pandas as pd
import re

df = pd.read_csv('corpus_data.csv')

# 1. 删除空文本
df = df[df['text'].notna() & (df['text'].str.strip() != '')]

# 2. HTML 标签清洗
df['text'] = df['text'].str.replace(r'<[^>]+>', '', regex=True)

# 3. 去除特殊字符 (保留中英文、英文标点)
df['text'] = df['text'].str.replace(r'[^\\w\\s\\u4e00-\\u9fff.,;:!?"\\'()-]', '', regex=True)

# 4. 去除多余空白
df['text'] = df['text'].str.replace(r'\\s+', ' ', regex=True).str.strip()

# 5. 精确去重
df.drop_duplicates(subset=['text'], keep='first', inplace=True)

# 6. 模糊去重 (相似度阈值)
# 可用 MinHash/SimHash 实现大规模去重

# 7. 文本长度过滤
df['char_len'] = df['text'].str.len()
df = df[(df['char_len'] >= 5) & (df['char_len'] <= 500)]

# 8. 语言分布平衡
lang_counts = df['language'].value_counts()
print(f"语言分布: {lang_counts.to_dict()}")

# 欠采样/过采样实现语言平衡
# from imblearn.under_sampling import RandomUnderSampler`,
    businessInsight: "训练数据质量直接决定 AI 模型表现。'Garbage In, Garbage Out' 是 AI 领域的铁律。语料去重可节省大量训练算力，HTML 清洗避免模型学到无关标签。数据平衡防止模型偏向某一语言或领域。"
  },
  {
    id: 5,
    title: "游戏玩家行为序列与留存漏斗分析",
    titleEn: "Gaming Player Funnel Analysis",
    description: "通过时间序列处理和漏斗分析，追踪玩家从注册到付费的转化路径。",
    background: "某手游上线后 DAU 增长放缓。产品团队需要分析玩家从注册 -> 新手引导 -> 首局游戏 -> 达到 5 级 -> 首次付费的完整转化漏斗，找出流失关键节点。",
    difficulty: "进阶",
    skills: ["时间序列", "rolling 窗口", "shift 操作", "漏斗转化", "留存率计算"],
    imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=640&h=360&fit=crop",
    dataset: {
      csv: `player_id,event_type,event_time,level,session_duration_min,is_paying
P001,register,2024-06-01 10:00:00,0,0,False
P001,tutorial_start,2024-06-01 10:02:00,0,2,False
P001,tutorial_complete,2024-06-01 10:15:00,1,13,False
P001,first_match,2024-06-01 10:20:00,1,18,False
P001,reach_level5,2024-06-03 14:30:00,5,120,False
P002,register,2024-06-01 11:00:00,0,0,False
P002,tutorial_start,2024-06-01 11:02:00,0,2,False
P002,quit,2024-06-01 11:05:00,0,5,False
P003,register,2024-06-02 09:00:00,0,0,False
P003,first_purchase,2024-06-02 09:30:00,3,30,True`,
      json: `[
  {"player_id": "P001", "event_type": "register", "event_time": "2024-06-01 10:00:00", "level": 0, "session_duration_min": 0, "is_paying": false},
  {"player_id": "P001", "event_type": "tutorial_complete", "event_time": "2024-06-01 10:15:00", "level": 1, "session_duration_min": 13, "is_paying": false}
]`
    },
    answer: `import pandas as pd

df = pd.read_csv('player_events.csv')
df['event_time'] = pd.to_datetime(df['event_time'])

# 1. 定义漏斗步骤
funnel_steps = ['register', 'tutorial_start', 'tutorial_complete', 'first_match', 'reach_level5', 'first_purchase']

# 2. 计算各步骤人数
funnel_counts = {}
for step in funnel_steps:
    funnel_counts[step] = df[df['event_type'] == step]['player_id'].nunique()

funnel_df = pd.DataFrame(list(funnel_counts.items()), columns=['step', 'users'])
funnel_df['conversion_rate'] = funnel_df['users'] / funnel_df['users'].iloc[0] * 100

# 3. 计算步骤间转化率
funnel_df['step_conversion'] = funnel_df['users'].pct_change() * 100

# 4. 次日留存率
df['event_date'] = df['event_time'].dt.date
register_dates = df[df['event_type'] == 'register'][['player_id', 'event_date']].rename(columns={'event_date': 'reg_date'})
retention = df[df['event_type'] == 'first_match'].merge(register_dates, on='player_id')
retention['days_diff'] = (retention['event_date'] - retention['reg_date']).dt.days
retention_rate = (retention['days_diff'] == 1).sum() / len(register_dates) * 100

# 5. 滚动平均 DAU
daily_players = df.groupby(df['event_time'].dt.date)['player_id'].nunique().reset_index()
daily_players['dau_ma7'] = daily_players['player_id'].rolling(window=7).mean()`,
    businessInsight: "漏斗分析揭示转化瓶颈。若 '新手引导完成 -> 首局游戏' 转化率低于 60%，说明引导设计有问题。若 '达到 5 级 -> 首次付费' 是最大流失点，可考虑在该节点推送限时优惠。留存率比 DAU 更能反映产品健康度。"
  },
  {
    id: 6,
    title: "金融信贷反欺诈特征工程",
    titleEn: "Credit Anti-fraud Feature Engineering",
    description: "构建信贷反欺诈特征工程管道，包含 Target Encoding、特征交叉与方差过滤。",
    background: "某消费金融公司每月收到 5 万笔贷款申请，欺诈率约 3%。传统规则引擎漏报率高，需要通过特征工程提升机器学习模型的欺诈识别能力。",
    difficulty: "高级",
    skills: ["Target Encoding", "特征交叉", "方差过滤", "WOE 编码", "信息值 IV"],
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=640&h=360&fit=crop",
    dataset: {
      csv: `app_id,age,income,employment_type,city_tier,loan_amount,dti_ratio,has_collateral,is_fraud
A001,32,85000,salaried,1,50000,0.35,True,False
A002,45,120000,salaried,1,200000,0.42,True,False
A003,22,0,unemployed,3,30000,0.00,False,True
A004,38,95000,self_employed,2,80000,0.28,False,False
A005,28,60000,salaried,2,150000,0.65,False,True
A006,55,200000,salaried,1,100000,0.20,True,False
A007,19,15000,student,3,20000,0.00,False,True
A008,41,110000,salaried,1,90000,0.33,True,False`,
      json: `[
  {"app_id": "A001", "age": 32, "income": 85000, "employment_type": "salaried", "city_tier": 1, "loan_amount": 50000, "dti_ratio": 0.35, "has_collateral": true, "is_fraud": false},
  {"app_id": "A003", "age": 22, "income": 0, "employment_type": "unemployed", "city_tier": 3, "loan_amount": 30000, "dti_ratio": 0.0, "has_collateral": false, "is_fraud": true}
]`
    },
    answer: `import pandas as pd
import numpy as np
from sklearn.feature_selection import VarianceThreshold

df = pd.read_csv('credit_data.csv')

# 1. 特征交叉
df['income_to_loan'] = df['income'] / df['loan_amount']
df['age_income_interaction'] = df['age'] * df['income']
df['dti_category'] = pd.cut(df['dti_ratio'], bins=[0, 0.2, 0.4, 0.6, 1.0],
                            labels=['low', 'medium', 'high', 'extreme'])

# 2. Target Encoding (带平滑防过拟合)
global_mean = df['is_fraud'].mean()
smooth = 10
for col in ['employment_type', 'city_tier']:
    agg = df.groupby(col)['is_fraud'].agg(['mean', 'count'])
    df[f'{col}_target_enc'] = (agg['mean'] * agg['count'] + global_mean * smooth) / (agg['count'] + smooth)

# 3. WOE 编码
for col in ['dti_category']:
    total_good = (df['is_fraud'] == False).sum()
    total_bad = (df['is_fraud'] == True).sum()
    woe_dict = {}
    for cat in df[col].dropna().unique():
        mask = df[col] == cat
        good = ((df[mask]['is_fraud'] == False).sum() + 0.5)
        bad = ((df[mask]['is_fraud'] == True).sum() + 0.5)
        woe_dict[cat] = np.log(good / total_good) - np.log(bad / total_bad)
    df[f'{col}_woe'] = df[col].map(woe_dict)

# 4. 方差过滤
selector = VarianceThreshold(threshold=0.01)
df_filtered = selector.fit_transform(df.select_dtypes(include=[np.number]))
low_var_features = df.select_dtypes(include=[np.number]).columns[~selector.get_support()]`,
    businessInsight: "反欺诈特征工程的核心是 '让异常变得可见'。收入/贷款比过低、无业但申请大额贷款等特征交叉能暴露欺诈模式。Target Encoding 将分类变量转化为目标相关性数值，但需要平滑处理防止过拟合。WOE 编码在金融风控中被广泛使用，其线性特性与逻辑回归天然匹配。"
  },
  {
    id: 7,
    title: "IoT 传感器时序数据异常检测",
    titleEn: "IoT Sensor Anomaly Detection",
    description: "对 IoT 传感器时序数据进行重采样、移动平均平滑与动态阈值异常检测。",
    background: "某智能制造工厂部署了 200+ 温度/压力传感器。传感器数据采样频率不一致，存在噪声毛刺。需要建立实时监控管道，自动检测异常读数以避免设备故障。",
    difficulty: "高级",
    skills: ["resample 重采样", "移动平均", "动态阈值", "EWMA", "异常标记"],
    imageUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=640&h=360&fit=crop",
    dataset: {
      csv: `timestamp,sensor_id,temperature,pressure,vibration
2024-07-01 08:00:00,S001,72.5,1.02,0.15
2024-07-01 08:00:03,S001,72.8,1.03,0.14
2024-07-01 08:00:07,S001,73.1,1.01,0.16
2024-07-01 08:01:00,S001,72.9,1.02,0.15
2024-07-01 08:01:30,S001,95.2,1.80,0.85
2024-07-01 08:02:00,S001,73.0,1.03,0.14
2024-07-01 08:02:15,S001,73.2,1.02,0.15
2024-07-01 08:03:00,S001,150.0,2.50,1.20
2024-07-01 08:04:00,S001,73.1,1.01,0.16`,
      json: `[
  {"timestamp": "2024-07-01 08:00:00", "sensor_id": "S001", "temperature": 72.5, "pressure": 1.02, "vibration": 0.15},
  {"timestamp": "2024-07-01 08:01:30", "sensor_id": "S001", "temperature": 95.2, "pressure": 1.80, "vibration": 0.85}
]`
    },
    answer: `import pandas as pd
import numpy as np

df = pd.read_csv('sensor_data.csv')
df['timestamp'] = pd.to_datetime(df['timestamp'])
df = df.set_index('timestamp')

# 1. 重采样到固定频率 (1分钟)
df_resampled = df.groupby('sensor_id').resample('1min').mean().dropna()

# 2. 移动平均平滑
df_resampled['temp_ma5'] = df_resampled['temperature'].rolling(window=5, min_periods=1).mean()
df_resampled['temp_ewma'] = df_resampled['temperature'].ewm(span=5).mean()

# 3. 动态阈值 (滚动均值 +/- 3*滚动标准差)
df_resampled['rolling_mean'] = df_resampled['temperature'].rolling(window=10).mean()
df_resampled['rolling_std'] = df_resampled['temperature'].rolling(window=10).std()
df_resampled['upper_bound'] = df_resampled['rolling_mean'] + 3 * df_resampled['rolling_std']
df_resampled['lower_bound'] = df_resampled['rolling_mean'] - 3 * df_resampled['rolling_std']

# 4. 异常标记
df_resampled['is_anomaly'] = (
    (df_resampled['temperature'] > df_resampled['upper_bound']) |
    (df_resampled['temperature'] < df_resampled['lower_bound'])
).fillna(False)

# 5. 异常持续检测 (连续 N 个异常才告警)
df_resampled['anomaly_group'] = (df_resampled['is_anomaly'] != df_resampled['is_anomaly'].shift()).cumsum()
anomaly_groups = df_resampled[df_resampled['is_anomaly']].groupby('anomaly_group')
sustained_anomalies = anomaly_groups.filter(lambda x: len(x) >= 3)`,
    businessInsight: "IoT 异常检测的关键是区分 '真实异常' 与 '传感器噪声'。移动平均平滑消除高频噪声，动态阈值比固定阈值更适应工况变化。'连续 N 个异常才告警' 策略可大幅降低误报率，避免运维人员产生告警疲劳。"
  },
  {
    id: 8,
    title: "多源数据融合与主数据治理",
    titleEn: "Multi-source Data Fusion & MDM",
    description: "整合多源异构数据，使用 merge/join/concat、模糊匹配与格式归一化。",
    background: "某集团完成并购后，需要整合 3 个子公司的客户数据。各公司使用不同的客户标识体系、地址格式和命名规范，存在大量重复记录和冲突字段。",
    difficulty: "进阶",
    skills: ["merge/join/concat", "模糊匹配", "格式归一化", "冲突解决", "Golden Record"],
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=640&h=360&fit=crop",
    dataset: {
      csv: `source,client_id,name,email,phone,address,created_date
sys_a,A001,张三,zhangsan@email.com,13800138000,北京市朝阳区建国路88号,2023-01-15
sys_a,A002,李 四,lisi@email.com,13900139000,上海市浦东新区陆家嘴100号,2023-03-20
sys_b,B101,Zhang San,zhangsan@email.com,+86-138-0013-8000,北京朝阳建国路88号,2023-02-10
sys_b,B102,王五,wangwu@email.com,13700137000,广州市天河区天河路200号,2023-04-05
sys_c,C001,张三,zhang.san@email.com,13800138000,北京市朝阳区建国路88号,2023-01-20
sys_c,C002,赵六,zhaoliu@email.com,13600136000,深圳市南山区科技园300号,2023-05-12`,
      json: `[
  {"source": "sys_a", "client_id": "A001", "name": "张三", "email": "zhangsan@email.com", "phone": "13800138000", "address": "北京市朝阳区建国路88号"},
  {"source": "sys_b", "client_id": "B101", "name": "Zhang San", "email": "zhangsan@email.com", "phone": "+86-138-0013-8000", "address": "北京朝阳建国路88号"}
]`
    },
    answer: `import pandas as pd
import re
from thefuzz import fuzz

df = pd.read_csv('client_data.csv')

# 1. 格式归一化 - 电话号码
def normalize_phone(phone):
    phone = re.sub(r'[^\\d+]', '', str(phone))
    phone = phone.replace('+86', '')
    return phone.zfill(11)

df['phone_norm'] = df['phone'].apply(normalize_phone)

# 2. 格式归一化 - 邮箱
df['email_norm'] = df['email'].str.lower().str.strip()

# 3. 格式归一化 - 姓名
df['name_norm'] = df['name'].str.replace(r'\\s+', '', regex=True)

# 4. 地址标准化
df['address_norm'] = (df['address']
    .str.replace('省', '')
    .str.replace('市', '')
    .str.replace('区', '')
    .str.replace('路', '路')
    .str.replace('号', '号'))

# 5. 基于多个字段的实体解析 (Record Linkage)
# 同一客户识别条件: 手机号相同 OR (邮箱相同 AND 姓名相似度 > 80)
df['name_match'] = df.groupby('email_norm')['name_norm'].transform(
    lambda x: x.apply(lambda n: any(fuzz.ratio(n, other) > 80 for other in x if n != other))
)

# 6. 生成 Golden Record (合并去重)
golden = df.groupby(['phone_norm']).agg({
    'client_id': lambda x: ','.join(sorted(x)),
    'name': 'first',
    'email': 'first',
    'address': 'first',
    'source': lambda x: ','.join(x),
    'created_date': 'min'
}).reset_index()`,
    businessInsight: "主数据治理 (MDM) 是企业数据基建的核心。多源数据融合的关键在于 '实体解析' (Entity Resolution) —— 确定不同系统中的记录是否指向同一实体。模糊匹配 (fuzzy matching) 处理拼写差异，规则引擎定义匹配策略。Golden Record 是 '单一客户视图' 的基础。"
  },
  {
    id: 9,
    title: "AI 数据质量监控与血缘追踪",
    titleEn: "AI Data Quality Monitoring",
    description: "构建数据 Schema 校验、自定义校验函数与元数据记录的质量监控体系。",
    background: "某 AI 团队的数据管道每天处理 TB 级数据，但数据质量问题（schema 变更、空值激增、分布漂移）频繁导致模型性能下降。需要建立自动化质量监控与血缘追踪系统。",
    difficulty: "高级",
    skills: ["Schema 校验", "自定义校验器", "分布漂移检测", "元数据记录", "数据血缘"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&h=360&fit=crop",
    dataset: {
      csv: `batch_id,table_name,column_name,record_count,null_count,null_pct,mean_value,std_value,min_value,max_value,ingestion_time
B20240701,users,id,100000,0,0.0,50000.0,28867.5,1,100000,2024-07-01 02:00:00
B20240701,users,age,100000,150,0.0015,35.2,12.3,18,80,2024-07-01 02:00:00
B20240701,users,income,100000,2000,0.02,58000.0,25000.0,0,500000,2024-07-01 02:00:00
B20240702,users,id,100500,0,0.0,50250.0,29000.0,1,100500,2024-07-02 02:00:00
B20240702,users,age,100500,5000,0.0498,34.8,15.1,18,80,2024-07-02 02:00:00
B20240702,users,income,100500,15000,0.1493,45000.0,30000.0,0,500000,2024-07-02 02:00:00`,
      json: `[
  {"batch_id": "B20240701", "table_name": "users", "column_name": "age", "record_count": 100000, "null_count": 150, "null_pct": 0.0015, "mean_value": 35.2, "std_value": 12.3},
  {"batch_id": "B20240702", "table_name": "users", "column_name": "age", "record_count": 100500, "null_count": 5000, "null_pct": 0.0498, "mean_value": 34.8, "std_value": 15.1}
]`
    },
    answer: `import pandas as pd
import numpy as np
from datetime import datetime

df = pd.read_csv('quality_metrics.csv')
df['ingestion_time'] = pd.to_datetime(df['ingestion_time'])

# 1. Schema 校验
expected_schema = {
    'users': {
        'id': {'dtype': 'int64', 'nullable': False, 'min': 1},
        'age': {'dtype': 'float64', 'nullable': True, 'min': 18, 'max': 100},
        'income': {'dtype': 'float64', 'nullable': True, 'min': 0}
    }
}

def validate_schema(df, schema):
    violations = []
    for col, rules in schema.items():
        if col in df.columns:
            if not rules['nullable'] and df[col].isnull().any():
                violations.append(f"{col}: 发现空值")
            if 'min' in rules and df[col].min() < rules['min']:
                violations.append(f"{col}: 最小值 {df[col].min()} < {rules['min']}")
            if 'max' in rules and df[col].max() > rules['max']:
                violations.append(f"{col}: 最大值 {df[col].max()} > {rules['max']}")
    return violations

# 2. 空值率突变检测
df['null_pct_change'] = df.groupby('column_name')['null_pct'].pct_change()
null_spikes = df[df['null_pct_change'] > 5]  # 空值率增长超过 5 倍

# 3. 分布漂移检测 (PSI - Population Stability Index)
def calculate_psi(expected, actual, bins=10):
    breakpoints = np.linspace(0, 1, bins + 1)
    expected_percents = np.histogram(expected, bins=breakpoints)[0] / len(expected)
    actual_percents = np.histogram(actual, bins=breakpoints)[0] / len(actual)
    expected_percents[expected_percents == 0] = 0.0001
    actual_percents[actual_percents == 0] = 0.0001
    psi = np.sum((actual_percents - expected_percents) * np.log(actual_percents / expected_percents))
    return psi

# 4. 血缘追踪记录
lineage_log = {
    'batch_id': 'B20240702',
    'source_tables': ['raw_users', 'stg_events'],
    'transformations': ['filter', 'join', 'aggregate'],
    'output_table': 'users',
    'quality_score': 0.95,
    'validated_at': datetime.now().isoformat()
}`,
    businessInsight: "数据质量监控是 ML Pipeline 的基础设施。Schema 校验在数据入口设置 '护栏'，空值率突变可能意味着上游数据源故障。PSI (群体稳定性指数) 是检测分布漂移的标准方法：PSI < 0.1 表示稳定，0.1-0.25 表示轻微漂移，> 0.25 表示显著漂移需要重新训练模型。"
  },
  {
    id: 10,
    title: "AI 辅助数据自动化分析与故事化报告",
    titleEn: "Automated Data Storytelling",
    description: "使用 pivot_table 构建自动化分析摘要，将数据转化为可读的故事化报告。",
    background: "某零售企业每周需要向管理层提交经营分析报告。传统手动制作 PPT 耗时耗力且容易出错。希望通过 Pandas 自动生成分析摘要，结合数据故事化模板，快速生成可读性强的分析报告。",
    difficulty: "高级",
    skills: ["pivot_table", "自动化摘要", "数据故事化", "模板引擎", "关键洞察提取"],
    imageUrl: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=640&h=360&fit=crop",
    dataset: {
      csv: `date,store,category,product,revenue,units,returns,customer_satisfaction
2024-07-01,北京旗舰店,电子产品,iPhone 15,299900,100,3,4.5
2024-07-01,北京旗舰店,电子产品,AirPods,59900,50,2,4.3
2024-07-01,北京旗舰店,配件,手机壳,15000,500,10,3.8
2024-07-01,上海旗舰店,电子产品,iPhone 15,359880,120,5,4.6
2024-07-01,上海旗舰店,电子产品,MacBook,899000,100,1,4.8
2024-07-02,北京旗舰店,电子产品,iPhone 15,329890,110,2,4.7
2024-07-02,上海旗舰店,配件,充电宝,8000,400,5,3.5
2024-07-02,广州旗舰店,电子产品,iPhone 15,269910,90,4,4.2`,
      json: `[
  {"date": "2024-07-01", "store": "北京旗舰店", "category": "电子产品", "product": "iPhone 15", "revenue": 299900, "units": 100, "returns": 3, "customer_satisfaction": 4.5},
  {"date": "2024-07-01", "store": "上海旗舰店", "category": "电子产品", "product": "MacBook", "revenue": 899000, "units": 100, "returns": 1, "customer_satisfaction": 4.8}
]`
    },
    answer: `import pandas as pd
import numpy as np

df = pd.read_csv('retail_data.csv')
df['date'] = pd.to_datetime(df['date'])

# 1. 多维透视表
# 按门店 x 品类的收入透视
store_category = pd.pivot_table(df, values='revenue',
                                 index='store', columns='category',
                                 aggfunc='sum', fill_value=0)

# 按日期 x 产品的销量透视
daily_sales = pd.pivot_table(df, values='units',
                              index='date', columns='product',
                              aggfunc='sum', fill_value=0)

# 2. 自动关键指标提取
total_revenue = df['revenue'].sum()
total_units = df['units'].sum()
avg_satisfaction = df['customer_satisfaction'].mean()
return_rate = df['returns'].sum() / df['units'].sum() * 100

# 3. 最佳/最差门店
store_performance = df.groupby('store').agg(
    revenue=('revenue', 'sum'),
    units=('units', 'sum'),
    satisfaction=('customer_satisfaction', 'mean')
).sort_values('revenue', ascending=False)
best_store = store_performance.index[0]
worst_store = store_performance.index[-1]

# 4. 自动生成报告模板
report = f"""
== 周度经营分析报告 ==

【核心指标】
总营收: ¥{total_revenue:,.0f}
总销量: {total_units:,} 件
平均满意度: {avg_satisfaction:.1f}/5.0
退货率: {return_rate:.1f}%

【门店表现】
最佳门店: {best_store} (营收 ¥{store_performance.iloc[0]['revenue']:,.0f})
待改善门店: {worst_store} (营收 ¥{store_performance.iloc[-1]['revenue']:,.0f})

【趋势洞察】
{generate_insights(df)}

== 报告生成时间: {pd.Timestamp.now().strftime('%Y-%m-%d %H:%M')} ==
"""

def generate_insights(df):
    insights = []
    daily_trend = df.groupby('date')['revenue'].sum()
    if daily_trend.iloc[-1] > daily_trend.iloc[0]:
        insights.append(f"营收呈上升趋势，从 ¥{daily_trend.iloc[0]:,.0f} 增长至 ¥{daily_trend.iloc[-1]:,.0f}")
    top_product = df.groupby('product')['revenue'].sum().idxmax()
    insights.append(f"{top_product} 是最畅销产品")
    return "\\n".join(insights)`,
    businessInsight: "自动化报告的核心价值不在于 '替代人工'，而在于 '释放分析时间'。将重复的数据汇总自动化，分析师可以将更多时间投入到深度洞察和业务策略上。数据故事化 (Data Storytelling) 强调用 '管理层能听懂的语言' 呈现数据，而非堆砌图表。'退货率超过 5%' 比 '退货字段均值为 3.2' 更有业务价值。"
  }
];

export function getProjectById(id: number): Project | undefined {
  return projects.find(p => p.id === id);
}

export function getAllProjectIds(): string[] {
  return projects.map(p => String(p.id));
}
